
import EmploymentVerification from '#models/employment_verification'
import Wallet from '#models/wallet'
import Subscription from '#models/subscription'
import AlertService from '#services/AlertService'
import AiService from '#services/ai_service'
import Employee from '#models/employee'
import Employment from '#models/employment'
import type { HttpContext } from '@adonisjs/core/http'
import appConfig from '../../config/app.js'
import { BulkVerifyEmploymentValidator, VerifyEmploymentValidator } from '#validators/Employment/VerifyValidator'
import VerificationService from '#services/verification_service'
import { DateTime } from 'luxon'
import hash from '@adonisjs/core/services/hash'
import crypto from 'node:crypto'

export default class VerificationController {
  /**
   * Bulk verification endpoint for multiple employees.
   * Streams a JSON response with progress and results for each employee.
   */
  async verifyBulk({ request, response, auth }: HttpContext) {
    const { employees: bulkRows } = await request.validateUsing(BulkVerifyEmploymentValidator)

    // 2. Prepare streaming response (use NDJSON for compatibility)
    response.response.setHeader('Content-Type', 'application/x-ndjson; charset=utf-8');
    response.response.setHeader('Transfer-Encoding', 'chunked');
    response.response.flushHeaders && response.response.flushHeaders();

    const sendBatch = (data: any) => {
      // Write each JSON object as a single line (NDJSON)
      response.response.write(JSON.stringify({ data }) + '\n');
    }
    // 3. Simulate streaming progress (replace with real logic as needed)
    let progress = 0;
    const companyId = auth.user?.companyId as any
    const total = bulkRows.length;
    const employees: any[] = [];
    const steps = [
      { label: "Checking employment records", status: "in_progress" },
      { label: "Analyzing timezone overlaps", status: "pending" },
      { label: "Cross-referencing company databases", status: "pending" },
      { label: "Generating AI insights", status: "pending" },
    ]
    const updateProgress = (index: number, status: string) => {
      steps[index].status = status;
      progress = Math.round((((index + 1) - 0.4) / total) * 100);
      sendBatch({
        steps,
        progress,
      });
    }
    let count = 0
    for (let i = 0; i < total; i++) {
      const row = bulkRows[i];
      updateProgress(count, 'in_progress');
      try{

      const hash = crypto.createHash('sha256').update(row.nationalId).digest('hex');

      // get employee by hash value
      const verificationStatus = await VerificationService.verifyEmployment({
      companyId,
      employeeHash: hash,
      jobType: auth.user?.company?.primaryEmploymentType as any,
      startDate: row.startDate as any,
    })
      // TODO: find where this current employee has multipleEmployment, timezoneOverlap and recentJobStart
      const findings = verificationStatus.findings; // TODO: auto fill findings with { type: "multipleEmployment", value: true }, { type: "timezoneOverlap", value: true }, { type: "recentJobStart", value: true },

      const companies = verificationStatus.companies; // TODO: fill companies with relevant data. name, timezone and startDate

      const status = findings.some((f) => f.value) ? 'flagged' : 'clear' // TODO: update status to handle proper checks
      const riskScore = 0; //TODO: Simple risk scoring based on findings

      employees.push({
        firstName: row.firstName,
        lastName: row.lastName,
        employeeEmail: verificationStatus.employee.companyEmail,
        employeeId: verificationStatus.employee.id,
        nationalId: hash,
        status,
        riskScore,
        findings,
        companies,
      });
      } catch (error) {
        console.error('Error verifying employee:', error);
      }
      updateProgress(count, 'completed');
      if(count < (steps.length - 1)) {
        count++
      }
    }
    sendBatch({
      steps,
      progress: 100,
      employees,
    });
    // End stream
    response.response.end();
    return;
  }
  async requestVerification({ request, auth, response }: HttpContext) {
    // 1. Validate payload using validator
    const payload = await request.validateUsing(VerifyEmploymentValidator)

    // 2. Plan/credit check
    const companyId = auth.user?.companyId
    if (!companyId) {
      return response.unauthorized({ error: 'No company context for user.' })
    }
    const canVerify = await this.canUserVerify(companyId + "" as string)
    if (canVerify?.error) {
      return response.paymentRequired({ error: canVerify?.error })
    }

    const { employment, employee } = await this.getEmploymentRequest(companyId, payload)

    // 5. Use VerificationService.verifyEmployment
    const verificationStatus = await VerificationService.verifyEmployment({
      companyId,
      employeeId: employee.id,
      jobType: payload.job_type,
      companyTimezoneId: payload.company_timezone_id,
      startDate: payload.start_date,
    })

    // 6. AI risk scoring if employment does not belong to this company or also has employment outside
    let aiResult: any = null
    let hasOtherEmployments = false
    if (!employment || employment.companyId !== companyId) {
      hasOtherEmployments = true
    } else {
      const otherEmployments = await Employment.query()
        .where('employee_id', employee.id)
        .whereNot('company_id', companyId)
        .where('status', 'active')
      if (otherEmployments.length > 0) {
        hasOtherEmployments = true
      }
    }
    if (hasOtherEmployments) {
      // TODO: Integrate with Gemini or free AI service for risk scoring
      aiResult = await AiService.riskScore(employee.id, { companyId, jobType: payload.job_type, startDate: payload.start_date })
    }

    // 7. Create verification record
    const verification = await EmploymentVerification.create({
      companyId,
      userId: employee.id,
      result: verificationStatus.code === 'ACTIVE_ELSEWHERE' ? 'multi_employment' : verificationStatus.code === 'WITHIN_2_MONTHS' ? 'within_2months' : 'clear',
    })

    // 8. Send alerts
    await AlertService.toEmployee(employee.id, 'verification_attempt', {
      companyId,
      result: verification.result,
      ai: aiResult,
    })
    await AlertService.toCompany(companyId, 'verification_attempt', {
      employeeId: employee.id,
      result: verification.result,
      ai: aiResult,
    })

    // 9. Respond clearly
    return response.ok({
      message: 'Verification completed.',
      verificationId: verification.id,
      result: verification.result,
      ai: aiResult,
      employee: {
        id: employee.id,
        firstName: employee.firstName,
        lastName: employee.lastName,
        companyEmail: employee.companyEmail,
        nationalIdType: employee.nationalIdType,
      },
    })
  }

  async checkStatus({ params }: HttpContext) {
    return await EmploymentVerification.findOrFail(params.id)
  }

  async canUserVerify(companyId: string) {
    const wallet = await Wallet.query().where({ ownerType: 'company', ownerId: companyId }).first()
    const subscription = await Subscription.query().where({ ownerType: 'company', ownerId: companyId, status: 'active' }).first()
    const verificationFee = appConfig.feePerVerification
    if (!subscription) {
      if (!wallet || wallet.balance < verificationFee) {
        return { error: 'Insufficient credits or active subscription required.', status: 'payment_required' }
      }
      wallet.balance -= verificationFee
      await wallet.save()
    }

    if (!subscription) {
      const thisMonth = new Date().getMonth()
      const verifications = await EmploymentVerification.query().where('companyId', companyId).whereRaw('extract(month from created_at) = ?', [thisMonth + 1]).count('* as c')
      if (verifications[0].$extras.c >= 1) {
        return ({ error: 'Free plan allows only 1 verification per month.', status: 'payment_required' })
      }
    }
  }

  async getEmploymentRequest(companyId: Employee['id'], payload: any) {

    // 3. Find employee by id, or add as new employee for this company
    let employee = await Employee.find(payload.employeeId)
    if (!employee) {
      const nationalIdHash = crypto.createHash('sha256').update(payload.nationalId).digest('hex');
      employee = await Employee.create({
        id: payload.employeeId,
        firstName: payload.firstName || '',
        lastName: payload.lastName || '',
        companyEmail: payload.companyEmail || '',
        nationalIdType: payload.nationalIdType || '',
        nationalIdHash: nationalIdHash || '',
      })
      // Also create employment record for this company
      await Employment.create({
        companyId,
        employeeId: employee.id,
        status: 'active',
        startDate: DateTime.fromISO(payload.startDate),
        jobType: payload.jobType,
        isVerified: false,
      })
    }

    // 4. Check if employee belongs to this company
    let employment = await Employment.query()
      .where('employee_id', employee.id)
      .where('company_id', companyId)
      .first()
    if (!employment) {
      // Add employment for this company
      employment = await Employment.create({
        companyId,
        employeeId: employee.id,
        status: 'active',
        startDate: DateTime.fromISO(payload.startDate),
        jobType: payload.jobType,
        isVerified: false,
      })
    }

    return { employment, employee }
  }
}
