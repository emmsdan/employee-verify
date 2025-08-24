import mail from '@adonisjs/mail/services/main'
import type User from '#models/user'
import env from '#start/env'

export default class EmailService {
  static fromEmail = env.get('SENDER_FROM_EMAIL')
  static async sendVerificationEmail(user: User, otp: string) {
    try {
      console.log('called email verify')
      await mail.send((message) => {
        message
          .to(user.email)
          .from(this.fromEmail)
          .subject('Verify your email address')
          .htmlView('emails/verify_email', { user, otp })
      })
    } catch (error) {
      console.error('Error sending email:', error)
    }
  }
}
