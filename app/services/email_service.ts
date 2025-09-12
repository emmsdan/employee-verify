import mail from '@adonisjs/mail/services/main'
import type User from '#models/user'
import env from '#start/env'
import { DateTime } from 'luxon'

export default class EmailService {
  static fromEmail = env.get('SENDER_FROM_EMAIL')
  static async sendVerificationEmail(user: User, otp: string) {
    try {
      await this.send(user.email, {
        subject: 'Verify your email address',
        templateId: 'verify_email',
        user: user?.toJSON?.() || user, otp
      })
    } catch (error) {
      console.error('Error sending email:', error)
    }
  }

  static async send(email: string, data: { templateId: string, subject: string } & Record<string, any>) {
    try {
      console.log(data)
      await mail.send((message) => {
        message
          .to(email)
          .from(this.fromEmail)
          .subject(data.subject)
          .htmlView(`emails/${data.templateId}`, data)
      })
    } catch (error) {
      console.error('Error sending email:', error)
    }
  }

  static async changePassword(user: User){
    await this.send(user.email, {
        subject: `${user.name } Your Account Password have been changed.`,
        templateId: 'change_password_success',
        name: user.name,
        timestamp: DateTime.fromISO(user.updatedAt as any).toLocaleString(DateTime.DATETIME_FULL)
      })
  }
}
