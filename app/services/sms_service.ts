export default class SmsService {
  static async send(to: string, message: string) {
    // TODO: Integrate with real SMS provider
    console.log(`[SMS] To: ${to} | Message: ${message}`)
  }
}
