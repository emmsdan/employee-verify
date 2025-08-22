import { DateTime } from 'luxon'
import CompanyEmployee from '#models/company_employee'
import CompanyEmployeeVerification from '#models/company_employee_verification'
import Employee from '#models/employee'
import CreditService from '#services/credit_service'
import AlertService from '#services/alert_service'

export default class VerificationService {
  static async verifyEmployment({
    companyId,
    employeeId, // db employee.id
    jobType, // 'fulltime' | 'parttime'
    companyTimezoneId,
    startDate, // ISO date
  }: {
    companyId: number
    employeeId: number
    jobType: 'fulltime'|'parttime'
    companyTimezoneId?: number | null
    startDate: string
  }) {
    // 1) Credits for verification initiation
    await CreditService.spend('company', companyId, 2, { action: 'verify_employment', employeeId })

    const employee = await Employee.findOrFail(employeeId)
    const start = DateTime.fromISO(startDate)
    const twoMonthsAgo = DateTime.now().minus({ months: 2 })

    // 2) Enforce 2-month window
    if (start > twoMonthsAgo) {
      await AlertService.toCompany(companyId, 'employment_status_alert', { reason: 'within_2months', employeeId }, employee.id)
      return { ok: false, code: 'WITHIN_2_MONTHS' }
    }

    // 3) Check other active employments
    const otherActive = await CompanyEmployee.query()
      .where('employeeId', employee.id)
      .andWhere('companyId', '!=', companyId)
      .andWhere('status', 'active')

    if (jobType === 'fulltime' && otherActive.length) {
      // alert both companies and employee
      await Promise.all([
        AlertService.toCompany(companyId, 'duplicate_employment_detected', { employeeId }),
        ...otherActive.map((e) => AlertService.toCompany(e.companyId, 'duplicate_employment_detected', { employeeId })),
        AlertService.toEmployee(employee.id, 'duplicate_employment_detected', { companies: [companyId, ...otherActive.map(e => e.companyId)] }),
      ])
      return { ok: false, code: 'ACTIVE_ELSEWHERE' }
    }

    // 4) Create/Upsert employment
    const ce = await CompanyEmployee.firstOrCreate(
      { companyId, employeeId, status: 'active' },
      { startDate: start.toISODate()!, jobType, companyTimezoneId: companyTimezoneId ?? null, isVerified: false }
    )

    // 5) Verify & audit
    ce.isVerified = true
    ce.verifiedAt = DateTime.now()
    await ce.save()

    await CompanyEmployeeVerification.create({
      companyEmployeeId: ce.id,
      isVerified: true,
      verifiedByUserId: null,
      verifiedAt: DateTime.now(),
      notes: 'Auto-verified via API',
    })

    // 6) Notify employee + current company
    await Promise.all([
      AlertService.toEmployee(employee.id, 'employee_verified', { companyId }),
      AlertService.toCompany(companyId, 'employee_verified', { employeeId }),
    ])

    return { ok: true, employmentId: ce.id }
  }
}
