import OtpVerification from '#models/otp_verification'
import { DateTime } from 'luxon'
import { randomInt } from 'crypto'

export default class OtpService {
  static async generate(userId: number, email: string) {
    const otp = (randomInt(100000, 999999)).toString()
    const expiresAt = DateTime.now().plus({ minutes: 10 })
    await OtpVerification.create({ userId, email, otp, expiresAt, verified: false })
    // TODO: send email
    return otp
  }

  static async verify(userId: number, otp: string) {
    const record = await OtpVerification.query()
      .where('userId', userId)
      .where('otp', otp)
      .where('expiresAt', '>', DateTime.now().toSQL())
      .where('verified', false)
      .first()
    if (!record) return false
    record.verified = true
    await record.save()
    return true
  }
}
