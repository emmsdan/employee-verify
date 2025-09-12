
import Employee from '#models/employee'
import Employment from '#models/employment'
import Wallet from '#models/wallet'
import Subscription from '#models/subscription'
import AlertService from '#services/AlertService'
import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import hash from '@adonisjs/core/services/hash'
import { bulkAddValidator } from '#validators/Employee/OnboardValidator'
import crypto from 'node:crypto'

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
    const onboarded = await Employee.query().where('company_email', auth.user!.email).count('* as c')
    if (Number(onboarded[0]?.$extras.c || 0) >= 1 && (!subscription)) {
      return response.forbidden({ error: 'Free plan allows only 1 onboarding. Upgrade for more.' })
    }
    const employee = await Employee.create({
      firstName: request.input('first_name'),
      lastName: request.input('last_name'),
      companyEmail: request.input('company_email'),
      nationalIdHash: request.input('national_id_hash'),
      nationalIdType: request.input('national_id_type'),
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
 
  
  async bulkAdd({ request, auth }: HttpContext) {
    const { employees } = await bulkAddValidator.validate(request.body());

    await auth.user!.load('company')
    const createdEmployees = []
    for (const emp of employees) {
      const nationalIdHash = crypto.createHash('sha256').update(emp.nationalId).digest('hex');
      
      const employee = await Employee.firstOrCreate({
        nationalIdHash,
        nationalIdType: emp.nationalIdType,
      },{
        firstName: emp.firstName,
        lastName: emp.lastName,
        companyEmail: emp.companyEmail,
        nationalIdHash,
        nationalIdType: emp.nationalIdType,
      })
      // Create employment
      await Employment.firstOrCreate({
        companyId: auth.user!.companyId,
        employeeId: employee.id,
      },{
        companyId: auth.user!.companyId,
        employeeId: employee.id,
        status: 'active',
        startDate: DateTime.now(),
        jobType: auth.user!.company.primaryEmploymentType || 'fulltime',
      })
      createdEmployees.push(employee)
    }
    return { success: true, count: createdEmployees.length, employees: createdEmployees }
  }
}
