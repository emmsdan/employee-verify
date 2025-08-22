import Employee from '#models/employee'
import VerificationCheck from '#models/verification_check'
import CreditService from '#services/credit_service'

export default class EmployeeLookupService {
  /** Returns { found: boolean, employee?, activeAtCompanyId? } and burns 1 credit */
  static async lookup(companyId: number, nationalIdHash: string, idType: 'NIN'|'BVN'|'SSN'|'OTHER', idCountry: string) {
    await CreditService.spend('company', companyId, 1, { action: 'lookup', idType, idCountry })
    const employee = await Employee.query().where({ nationalIdHash, idType, idCountry }).first()
    let result: 'not_found'|'found_active'|'found_inactive' = 'not_found'
    let matchedCompanyId: number | null = null

    if (employee) {
      const activeEmployment = await employee.related('companyEmployees')
        .query()
        .where('status', 'active')
        .first()
      if (activeEmployment) { result = 'found_active'; matchedCompanyId = activeEmployment.companyId }
      else result = 'found_inactive'
    }

    await VerificationCheck.create({
      companyId,
      requestedByUserId: null,
      nationalIdHash, idType, idCountry,
      result,
      matchedEmployeeId: employee?.id ?? null,
      matchedCompanyId,
      creditsConsumed: 1,
    })

    return { found: !!employee, employee, activeAtCompanyId: matchedCompanyId, result }
  }
}
