import User from '#models/user'

export type OtpChannel = 'email' | 'phone' | 'both'
export type UserRegisteredEvent = { user: User, type: OtpChannel | OtpChannel[], otp: string }
declare module '@adonisjs/core/types' {
  interface EventsList {
    'user:registered': UserRegisteredEvent
  }
}
