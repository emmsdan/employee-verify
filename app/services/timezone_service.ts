import CompanyTimezone from '#models/company_timezone'
import CreditService from '#services/credit_service'

export default class TimezoneService {
  static async addTimezone(companyId: number, timezone: string, workStart?: string, workEnd?: string, employmentTypeDefault: 'fulltime'|'parttime'='fulltime') {
    const count = await CompanyTimezone.query().where('companyId', companyId).count('* as c').first()
    const hasFree = (parseInt(count?.$extras.c ?? '0', 10) < 2)
    if (!hasFree) {
      await CreditService.spend('company', companyId, 5, { action: 'add_timezone', timezone })
    }
    return CompanyTimezone.create({
      companyId, timezone, workStart, workEnd, employmentTypeDefault, isPaidSlot: !hasFree,
    })
  }
}
