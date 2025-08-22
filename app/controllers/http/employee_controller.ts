
import Employee from '#models/employee'
import Employment from '#models/employment'
import Wallet from '#models/wallet'
import Subscription from '#models/subscription'
import AlertService from '#services/AlertService'
import type { HttpContext } from '@adonisjs/core/http'

export default class EmployeeController {
  async onboard({ request, auth, response }: HttpContext) {
    // Enforce onboarding fee or active subscription
    const wallet = await Wallet.query().where({ ownerType: 'employee', ownerId: auth.user!.id }).first()
    const subscription = await Subscription.query().where({ ownerType: 'employee', ownerId: auth.user!.id, status: 'active' }).first()
    const onboardingFee = 100 // credits, configurable
    if (!subscription) {
      if (!wallet || wallet.balance < onboardingFee) {
        return response.paymentRequired({ error: 'Onboarding fee required or active subscription needed.' })
      }
      wallet.balance -= onboardingFee
      await wallet.save()
    }
    // Plan limit: only 1 onboarding per free plan
    const onboarded = await Employee.query().where('userId', auth.user!.id).count('* as c')
    if (onboarded[0].$extras.c >= 1 && (!subscription)) {
      return response.forbidden({ error: 'Free plan allows only 1 onboarding. Upgrade for more.' })
    }
    const employee = await Employee.create({
      userId: auth.user!.id,
      fullName: request.input('full_name'),
      nationalIdHash: request.input('national_id_hash'),
      idType: request.input('id_type'),
      idCountry: request.input('id_country'),
      photoUrl: request.input('photo_url'),
    })
    // Detection window config
    auth.user!.detectionWindowDays = request.input('detection_window_days', 60)
    await auth.user!.save()
    // Trigger onboarding alert
    await AlertService.toEmployee(employee.id, 'employee_verified', { onboarding: true })
    return employee
  }

  async setDetectionLimit({ request, auth }: HttpContext) {
    auth.user!.detectionWindowDays = request.input('days')
    await auth.user!.save()
    return { ok: true, days: auth.user!.detectionWindowDays }
  }

  async getEmployments({ auth }: HttpContext) {
    return Employment.query().where('employee_id', auth.user!.id).preload('company')
  }
}
