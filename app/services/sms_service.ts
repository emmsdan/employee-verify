export default class SmsService {
  static async send(to: string, message: string) {
    // TODO: Integrate with real SMS provider
    console.log(`[SMS] To: ${to} | Message: ${message}`)
  }

  static async sendOtp(phone: string, otp: string) {
    // Simple wrapper for OTP SMS
    await this.send(phone, `Your verification code is: ${otp}`)
  }
}
