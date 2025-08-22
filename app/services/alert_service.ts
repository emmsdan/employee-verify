import Alert from '#models/alert'

export default class AlertService {
  static async toEmployee(employeeId: number, type: string, payload: any = {}, companyId?: number) {
    return Alert.create({
      recipientType: 'employee',
      recipientId: employeeId,
      employeeId,
      companyId,
      alertType: type,
      payload,
    })
  }

  static async toCompany(companyId: number, type: string, payload: any = {}, employeeId?: number) {
    return Alert.create({
      recipientType: 'company',
      recipientId: companyId,
      companyId,
      employeeId,
      alertType: type,
      payload,
    })
  }
}
