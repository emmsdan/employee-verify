
import User from '#models/user'
import Company from '#models/company'
import Wallet from '#models/wallet'
import OtpService from '#services/otp_service'
import type { HttpContext } from '@adonisjs/core/http'
import { ForgotPasswordValidator, RegisterValidator, ResetPasswordValidator } from '#validators/Auth/RegistrationValidator'
import appConfig from '../../config/app.js'
import Timezone from '#models/timezone'
import emitter from '@adonisjs/core/services/emitter'
import { DateTime } from 'luxon'

export default class AuthController {
  /**
   * @register
   * @description Register a new user and company
   * @requestBody {
   *   "email": "string",
   *   "phone": "string",
   *   "password": "string",
   *   "confirmPassword": "string",
   *   "companyName": "string",
   *   "employmentType": "fulltime|parttime",
   *   "timezones": ["string"],
   *   "detectionDuration": "string",
   *   "acceptTerms": true
   * }
   * @responseBody 201 - { message: 'User created. Please verify OTP sent to your email.' }
   * @responseBody 400 - { error: '...' }
   * @responseBody 500 - { error: '...' }
   */
  async register({ request, response }: HttpContext) {
    const payload = await request.validateUsing(RegisterValidator)
    if (!payload.acceptTerms) {
      return response.badRequest({ error: 'You must accept the terms.' })
    }

    // Check if user already exists
    const existingUser = await User.query().where('email', payload.email).first()
    if (existingUser) {
      return response.badRequest({ error: 'Email already registered.' })
    }

    // Create company
    const company = await Company.create({
      name: payload.companyName,
      email: payload.email,
      primaryEmploymentType: payload.employmentType,
      freeTimezoneSlots: appConfig.freeTimezoneSlots,
    })
    // Create company wallet
    await Wallet.create({ 
      ownerType: 'company', 
      ownerId: company.id,
       balance: appConfig.freeCredit,
       totalCredits: appConfig.freeCredit,
      })

    // Create user (employer)
    const user = await User.create({
       name: payload.fullName,
      email: payload.email,
      password: payload.password,
      role: 'employer',
      active: false,
      companyId: company.id,
      detectionWindowDays: Number(payload.detectionDuration) * 30,
      notifyOnVerification: true,
      profileVisible: true,
    })
    // Create user wallet
    await Wallet.create({ ownerType: 'employee', ownerId: user.id, balance: 0 })

    await Timezone.createMany(payload.timezones.map((timezone) => ({ timezone, companyId: company.id, employmentTypeDefault: payload.employmentType })))

    // Generate and send OTP
    await OtpService.generate(user, 'both')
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

  /**
   * @resendOtp
   * @description Resend OTP to user for account verification
   * @requestBody { "email": "string" }
   * @responseBody 200 - { message: 'OTP resent successfully.' }
   * @responseBody 400 - { error: '...' }
   */
  async resendOtp({ request, response }: HttpContext) {
    const { email } = request.only(['email'])
    if (!email) {
      return response.badRequest({ error: 'Email is required.' })
    }
    const user = await User.query().where('email', email).first()
    if (!user) {
      return response.badRequest({ error: 'User not found.' })
    }
    await OtpService.generate(user, 'both')
    return response.ok({ message: 'OTP resent successfully.' })
  }

  async me({ auth }: HttpContext) {
    return auth.user
  }


  /**
   * @forgotPassword
   * @description Send OTP to email or phone for password reset
   * @requestBody { "email": "string" } or { "phone": "string" }
   * @responseBody 200 - { message: 'OTP sent for password reset.' }
   * @responseBody 400 - { error: '...' }
   */
  async forgotPassword({ request, response }: HttpContext) {
    const { email, phone } = await request.validateUsing(ForgotPasswordValidator)
    if (!email && !phone) {
      return response.badRequest({ error: 'Email or phone is required.' })
    }
    let user
    if (email) {
      user = await User.query().where('email', email).first()
    } else if (phone) {
      user = await User.query().where('phone', phone).first()
    }
    if (!user) {
      return response.badRequest({ error: 'User not found.' })
    }
    await OtpService.generate(user, email ? 'email' : 'phone')
    return response.ok({ message: 'OTP sent for password reset.' })
  }

  /**
   * @resetPassword
   * @description Reset password using OTP
   * @requestBody { "email": "string", "otp": "string", "password": "string" } or { "phone": "string", "otp": "string", "password": "string" }
   * @responseBody 200 - { message: 'Password reset successful.' }
   * @responseBody 400 - { error: '...' }
   */
  async resetPassword({ request, response }: HttpContext) {
    const { email, phone, otp, password } = await request.validateUsing(ResetPasswordValidator)
    if ((!email && !phone) || !otp || !password) {
      return response.badRequest({ error: 'Email/phone, OTP, and password are required.' })
    }
    let user
    if (email) {
      user = await User.query().where('email', email).first()
    } else if (phone) {
      user = await User.query().where('phone', phone).first()
    }
    if (!user) {
      return response.badRequest({ error: 'User not found.' })
    }
    const ok = await OtpService.verify(user.id, otp)
    if (!ok) return response.badRequest({ error: 'Invalid or expired OTP' })
    user.password = password
    await user.save()
    // Send notification email (if email exists)
    if (user.email) {
      emitter.emit('user:changed-password', { user })
      console.log(`Password changed for user: ${user.email}`)
    }
    return response.ok({ message: 'Password reset successful.' })
  }
}
