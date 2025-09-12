import { DateTime } from 'luxon'
import CompanyEmployee from '#models/employment'
import Employee from '#models/employee'
import AlertService from '#services/alert_service'
import CompanyTimezones from '#models/timezone'
import EmploymentVerification from '#models/employment_verification'

export default class VerificationService {
  static async verifyEmployment({
    companyId,
    employeeHash, // db employee.id
    jobType, // 'fulltime' | 'parttime'
    startDate, // ISO date
  }: {
    companyId: number
    employeeHash: string
    jobType: 'fulltime'|'parttime'
    startDate: string
  }) {

    const employee = await Employee.findByOrFail('nationalIdHash', employeeHash)
    const start = DateTime.fromISO(startDate)
    const twoMonthsAgo = DateTime.now().minus({ months: 2 })
    let findings = []

    // 2) Enforce 2-month window
    if (start > twoMonthsAgo) {
      await AlertService.toCompany(companyId, 'employment_status_alert', { reason: 'within_2months', employeeId }, employee.id)
      findings.push({ type: 'recentJobStart', value: true })
    }

    // 3) Check other active employments
    const companies = await CompanyEmployee.query()
      .where('employeeId', employee.id)
      .andWhere('companyId', '!=', companyId)
      .andWhere('status', 'active')

    if (jobType === 'fulltime' && companies.length) {
      // alert both companies and employee
      await Promise.all([
        AlertService.toCompany(companyId, 'duplicate_employment_detected', { employeeId }),
        ...companies.map((e) => AlertService.toCompany(e.companyId, 'duplicate_employment_detected', { employeeId })),
        AlertService.toEmployee(employee.id, 'duplicate_employment_detected', { companies: [companyId, ...companies.map(e => e.companyId)] }),
      ])
      findings.push({ type: 'multipleEmployment', value: true })
    }
    // 4) Check additional


    // 5) Verify & audit
    const verificationResults = findings.map((finding) => ({
      companyId,
      employeeId: employee.id,
      ...finding,
    }))

    const result = await EmploymentVerification.create({
      companyId,
      userId: employee.id,
      result: findings.find(f => f.type === 'multipleEmployment') ? 'multi_employment' : findings.find(f => f.type === 'recentJobStart') ? 'within_2months' : 'clear',
    })

    // 6) Notify employee + current company
    await Promise.all([
      AlertService.toEmployee(employee.id, 'employee_verified', { companyId }),
      AlertService.toCompany(companyId, 'employee_verified', { employeeId: employee.id }),
    ])

    return { ok: true, result, findings: verificationResults, companies, employee}
  }
}
