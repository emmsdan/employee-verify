
import EmploymentVerification from '#models/employment_verification'
import Wallet from '#models/wallet'
import Subscription from '#models/subscription'
import AlertService from '#services/AlertService'
import AiService from '#services/ai_service'
import type { HttpContext } from '@adonisjs/core/http'

export default class VerificationController {
  async requestVerification({ request, auth, response }: HttpContext) {
    // Plan/credit check
    const wallet = await Wallet.query().where({ ownerType: 'company', ownerId: auth.user!.id }).first()
    const subscription = await Subscription.query().where({ ownerType: 'company', ownerId: auth.user!.id, status: 'active' }).first()
    const verificationFee = 10 // credits, configurable
    if (!subscription) {
      if (!wallet || wallet.balance < verificationFee) {
        return response.paymentRequired({ error: 'Insufficient credits or active subscription required.' })
      }
      wallet.balance -= verificationFee
      await wallet.save()
    }
    // Plan limit: free plan 1 verification/month
    if (!subscription) {
      const thisMonth = new Date().getMonth()
      const verifications = await EmploymentVerification.query().where('companyId', auth.user!.id).whereRaw('extract(month from created_at) = ?', [thisMonth + 1]).count('* as c')
      if (verifications[0].$extras.c >= 1) {
        return response.forbidden({ error: 'Free plan allows only 1 verification per month.' })
      }
    }
    // AI risk scoring
    const aiResult = await AiService.riskScore(request.input('employee_id'), { companyId: auth.user!.id })
    // Create verification
    const verification = await EmploymentVerification.create({
      companyId: auth.user!.id,
      userId: request.input('employee_id'),
      result: aiResult.score,
    })
    // Trigger notifications
    await AlertService.toEmployee(request.input('employee_id'), 'verification_attempt', { companyId: auth.user!.id, ai: aiResult })
    await AlertService.toCompany(auth.user!.companyId, 'verification_attempt', { employeeId: request.input('employee_id'), ai: aiResult })
    return verification
  }

  async checkStatus({ params }: HttpContext) {
    return await EmploymentVerification.findOrFail(params.id)
  }
}
