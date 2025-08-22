import Alert from '#models/alert'
import User from '#models/user'
import Company from '#models/company'
import EmailService from '#services/email_service'
import SmsService from '#services/sms_service'

export default class AlertService {
  static async toEmployee(employeeId: number, type: string, payload: any = {}, companyId?: number) {
    const alert = await Alert.create({
      recipientType: 'employee',
      recipientId: employeeId,
      employeeId,
      companyId,
      alertType: type,
      payload,
    })
    // Send email/SMS if employee has those enabled
    const user = await User.find(employeeId)
    if (user) {
      await EmailService.send(user.email, `Alert: ${type}`, JSON.stringify(payload))
      // Optionally send SMS if premium
      if (user.role === 'employee' && payload.sms) {
        await SmsService.send(user.email, `Alert: ${type}`)
      }
    }
    return alert
  }

  static async toCompany(companyId: number, type: string, payload: any = {}, employeeId?: number) {
    const alert = await Alert.create({
      recipientType: 'company',
      recipientId: companyId,
      companyId,
      employeeId,
      alertType: type,
      payload,
    })
    // Send email/SMS to all company users
    const company = await Company.find(companyId)
    if (company) {
      await EmailService.send(company.email, `Alert: ${type}`, JSON.stringify(payload))
      // Optionally send SMS if premium
      if (payload.sms) {
        await SmsService.send(company.email, `Alert: ${type}`)
      }
    }
    return alert
  }
}
