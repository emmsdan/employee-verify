
import User from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'
import OtpService from '#services/otp_service'

export default class AuthController {
  async register({ request, response }: HttpContext) {
    const data = request.only(['email', 'password', 'role'])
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
    const { email, password } = request.only(['email', 'password'])
    const user = await User.query().where('email', email).first()
    if (!user) return response.unauthorized({ error: 'Invalid credentials' })
    if (!user.active) return response.forbidden({ error: 'Account not verified. Please complete OTP verification.' })
    const token = await auth.use('api').attempt(email, password)
    return { token }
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
