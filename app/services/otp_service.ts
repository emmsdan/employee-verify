
import OtpVerification from '#models/otp_verification'
import { DateTime } from 'luxon'
import { randomInt } from 'crypto'
import EmailService from './email_service.js'
import SmsService from './sms_service.js'
import type User from '#models/user'
import emitter from '@adonisjs/core/services/emitter'
import { OtpChannel } from '../../types/events.js'

export default class OtpService {
  /**
   * Generate and send OTP to user via email/phone/both
   * @param user User model instance
   * @param type 'email' | 'phone' | 'both'
   */
  static async generate(user: User, type: OtpChannel | OtpChannel[] = 'email', action?: string) {
    const otp = "EV" + (randomInt(100000, 999999)).toString()
    const expiresAt = DateTime.now().plus({ minutes: 10 })
    await OtpVerification.create({ userId: user.id, email: user.email, otp, expiresAt, verified: false })
    emitter.emit('user:registered', { user, type, otp, action })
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
