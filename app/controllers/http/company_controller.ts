import Company from '#models/company'
import type { HttpContext } from '@adonisjs/core/http'

export default class CompanyController {
  async create({ request, auth }: HttpContext) {
    return await Company.create({
      userId: auth.user!.id,
      name: request.input('name'),
      timezone: request.input('timezone'),
    })
  }

  async updateTimezones({ request, auth }: HttpContext) {
    const company = await Company.findByOrFail('user_id', auth.user!.id)
    company.timezones = request.input('timezones') // up to 2 for free
    await company.save()
    return company
  }

  async verifyEmployee({ request, auth }: HttpContext) {
    const company = await Company.findByOrFail('user_id', auth.user!.id)
    // employee lookup
    // add employment record
    // check if already employed elsewhere
    // trigger alerts
    return { status: 'verification_initiated' }
  }
}
