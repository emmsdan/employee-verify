import Employee from '#models/employee'
import Employment from '#models/employment'
import type { HttpContext } from '@adonisjs/core/http'

export default class EmployeeController {
  async onboard({ request, auth }: HttpContext) {
    const employee = await Employee.create({
      userId: auth.user!.id,
      nin: request.input('nin'),
      bvn: request.input('bvn'),
      ssn: request.input('ssn'),
      photoUrl: request.input('photo_url'),
      maxEmploymentDetectionMonths: request.input('max_months', 2),
    })
    return employee
  }

  async setDetectionLimit({ request, auth }: HttpContext) {
    const employee = await Employee.findByOrFail('user_id', auth.user!.id)
    employee.maxEmploymentDetectionMonths = request.input('max_months')
    await employee.save()
    return employee
  }

  async getEmployments({ auth }: HttpContext) {
    return Employment.query().where('employee_id', auth.user!.id).preload('company')
  }
}
