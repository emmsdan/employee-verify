import EmploymentVerification from '#models/employment_verification'
import type { HttpContext } from '@adonisjs/core/http'

export default class VerificationController {
  async requestVerification({ request, auth }: HttpContext) {
    const verification = await EmploymentVerification.create({
      companyId: auth.user!.id,
      employeeIdentifier: request.input('nin') || request.input('bvn') || request.input('ssn'),
      status: 'pending',
    })
    return verification
  }

  async checkStatus({ params }: HttpContext) {
    return await EmploymentVerification.findOrFail(params.id)
  }
}
