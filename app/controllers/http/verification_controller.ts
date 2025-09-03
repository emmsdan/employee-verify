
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

export default class VerificationController {
  /**
   * Bulk verification endpoint for multiple employees.
   * Streams a JSON response with progress and results for each employee.
   */
  async verifyBulk({ request, response, auth }: HttpContext) {
    const { employees: bulkRows } = await request.validateUsing(BulkVerifyEmploymentValidator)

    // 2. Prepare streaming response
    response.response.setHeader('Content-Type', 'application/json; charset=utf-8');
    response.response.setHeader('Transfer-Encoding', 'chunked');
    response.response.flushHeaders && response.response.flushHeaders();

    // 3. Simulate streaming progress (replace with real logic as needed)
    let progress = 0;
    const total = bulkRows.length;
    const employees: any[] = [];
    for (let i = 0; i < total; i++) {
      const row = bulkRows[i];
      // Simulate processing delay (remove in production)
      await new Promise((r) => setTimeout(r, 100));
      // Simulate findings and companies (replace with real logic)
      const findings = [
        { type: "multipleEmployment", value: true },
        { type: "timezoneOverlap", value: true },
        { type: "recentJobStart", value: true },
      ];
      const companies = [
        { name: "TechCorp Inc.", timezone: "UTC-5 (EST)", startDate: "2024-01-10" },
        { name: "Digital Solutions Ltd.", timezone: "UTC-5 (EST)", startDate: "2024-01-08" },
      ];
      employees.push({
        firstName: row.firstName,
        lastName: row.lastName,
        employeeEmail: row.employeeEmail,
        employeeId: row.employeeId,
        nationalId: row.nationalId,
        status: "flagged",
        riskScore: 85,
        findings,
        companies,
      });
      progress = Math.round(((i + 1) / total) * 100);
      // Stream partial progress (optional, for real-time UI)
      const chunk = JSON.stringify({
        data: {
          status: progress === 100 ? "completed" : "in_progress",
          employees,
          aiInsights: {
            riskLevel: "High",
            attentionDivision: "Likely",
            recommendations: [
              "Schedule immediate performance review",
              "Multiple of your employees are flagged for review. this could be a sign of poor hiring practices",
              "Clarify employment terms and expectations",
              "Monitor productivity metrics closely",
            ],
          },
          steps: [
            { label: "Checking employment records", status: "completed" },
            { label: "Analyzing timezone overlaps", status: "completed" },
            { label: "Cross-referencing company databases", status: "completed" },
            { label: "Generating AI insights", status: "completed" },
          ],
          progress,
        },
      }) + "\n";
      response.response.write(chunk);
    }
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

    // 3. Find employee by id, or add as new employee for this company
    let employee = await Employee.find(payload.employee_id)
    if (!employee) {
      // Add as new employee for this company
      employee = await Employee.create({
        id: payload.employee_id,
        firstName: payload.first_name || '',
        lastName: payload.last_name || '',
        companyEmail: payload.company_email || '',
        nationalIdType: payload.national_id_type || '',
        nationalIdHash: payload.national_id_hash || '',
      })
      // Also create employment record for this company
      await Employment.create({
        companyId,
        employeeId: employee.id,
        status: 'active',
        startDate: DateTime.fromISO(payload.start_date),
        jobType: payload.job_type,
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
        startDate: DateTime.fromISO(payload.start_date),
        jobType: payload.job_type,
        isVerified: false,
      })
    }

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

  async canUserVerify(companyId: string){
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
}
