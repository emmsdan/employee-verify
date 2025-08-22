
import AdminConfig from '#models/admin_config'
import AccountSuspension from '#models/account_suspension'
import EmploymentVerification from '#models/employment_verification'
import User from '#models/user'
import Company from '#models/company'
import Wallet from '#models/wallet'
import AiAuditLog from '#models/ai_audit_log'
import { DateTime } from 'luxon'
import type { HttpContext } from '@adonisjs/core/http'

export default class AdminController {
  /**
   * @configs
   * @description Get all admin config
   * @responseBody 200 - { "data": "<Review[]>.with(reviewer).paginated()", "meta": {} }
   * @responseBody 500 - Error fetching data
   */
  async configs() {
    const data = await AdminConfig.all()
    return { data, message: 'successfully returned' }
  }

/**
   * @updateConfig
   * @description update config by id
   * @paramPath id - config id
   * @requestBody {  "value": "string" }
   * @responseBody 500 - Error fetching data
   */
  async updateConfig({ request, params }: HttpContext) {
    const config = await AdminConfig.findOrFail(params.id)
    config.value = request.input('value')
    await config.save()
    return { data: config }
  }

  async stats() {
    const totalEmployees = await User.query().where('role', 'employee').count('* as c')
    const totalVerifications = await EmploymentVerification.query().count('* as c')
    const creditsConsumed = await Wallet.query().sum('balance as total')
    const aiInsights = await AiAuditLog.query().count('* as c')
    return {
      totalEmployees: totalEmployees[0].$extras.c,
      totalVerifications: totalVerifications[0].$extras.c,
      creditsConsumed: creditsConsumed[0].$extras.total,
      aiInsights: aiInsights[0].$extras.c,
    }
  }

  async approveVerification({ params }: HttpContext) {
    const verification = await EmploymentVerification.findOrFail(params.id)
    verification.result = 'clear'
    await verification.save()
    return { ok: true }
  }

  async rejectVerification({ params }: HttpContext) {
    const verification = await EmploymentVerification.findOrFail(params.id)
    verification.result = 'multi_employment'
    await verification.save()
    return { ok: true }
  }

  async suspendAccount({ request }: HttpContext) {
    const { userId, reason, until } = request.only(['userId', 'reason', 'until'])
    await AccountSuspension.create({ userId, reason, until: DateTime.fromISO(until) })
    return { ok: true }
  }
}
