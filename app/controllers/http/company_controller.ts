
import Company from '#models/company'
import Wallet from '#models/wallet'
import Subscription from '#models/subscription'
import AlertService from '#services/AlertService'
import type { HttpContext } from '@adonisjs/core/http'

export default class CompanyController {
  async create({ request, auth, response }: HttpContext) {
    // Plan limit: only 1 company per free plan
    const companies = await Company.query().where('userId', auth.user!.id).count('* as c')
    const subscription = await Subscription.query().where({ ownerType: 'company', ownerId: auth.user!.id, status: 'active' }).first()
    if (companies[0].$extras.c >= 1 && !subscription) {
      return response.forbidden({ error: 'Free plan allows only 1 company. Upgrade for more.' })
    }
    return await Company.create({
      userId: auth.user!.id,
      name: request.input('name'),
      timezone: request.input('timezone'),
    })
  }

  async updateTimezones({ request, auth, response }: HttpContext) {
    const company = await Company.findByOrFail('user_id', auth.user!.id)
    const wallet = await Wallet.query().where({ ownerType: 'company', ownerId: company.id }).first()
    const subscription = await Subscription.query().where({ ownerType: 'company', ownerId: company.id, status: 'active' }).first()
    const timezones = request.input('timezones')
    const freeSlots = 2 // configurable
    if (timezones.length > freeSlots && !subscription) {
      const extra = timezones.length - freeSlots
      const fee = extra * 5 // credits per extra timezone
      if (!wallet || wallet.balance < fee) {
        return response.paymentRequired({ error: 'Insufficient credits for extra timezones.' })
      }
      wallet.balance -= fee
      await wallet.save()
    }
    company.timezones = timezones
    await company.save()
    await AlertService.toCompany(company.id, 'employment_status_alert', { timezones })
    return company
  }

  async verifyEmployee({ request, auth }: HttpContext) {
    const company = await Company.findByOrFail('user_id', auth.user!.id)
    // TODO: employee lookup, employment record, alerts, etc.
    await AlertService.toCompany(company.id, 'verification_attempt', { employee: request.input('employee_id') })
    return { status: 'verification_initiated' }
  }
}
