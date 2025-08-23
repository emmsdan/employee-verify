
import User from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'
import OtpService from '#services/otp_service'

export default class AuthController {
  async register({ request, response }: HttpContext) {
    const data = request.only(['email', 'password', 'company'])
    if (!['employer', 'employee'].includes(data.role)) {
      return response.badRequest({ error: 'Invalid role' })
    }
    // Create user as inactive until OTP verified
    const user = await User.create({ ...data, active: false })
    // Generate and send OTP
    await OtpService.generate(user.id, user.email)
    return response.created({ message: 'User created. Please verify OTP sent to your email.' })
  }

  async login({ auth, request, response }: HttpContext) {
    const { email, password } = request.only(['email', 'password', 'apiKey'])
    const user = await User.verifyCredentials(email, password)

    await auth.use('web').login(user)
    response.redirect('/dashboard')
  }

  async verifyOtp({ request, response }: HttpContext) {
    const { email, otp } = request.only(['email', 'otp'])
    const user = await User.query().where('email', email).firstOrFail()
    const ok = await OtpService.verify(user.id, otp)
    if (!ok) return response.badRequest({ error: 'Invalid or expired OTP' })
    user.active = true
    await user.save()
    return { message: 'Account verified. You may now log in.' }
  }

  async me({ auth }: HttpContext) {
    return auth.user
  }
}
