import User from '#models/user'

export type OtpChannel = 'email' | 'phone' | 'both'
export type UserRegisteredEvent = { user: User, type: OtpChannel | OtpChannel[], otp: string, action?: string }
export type UserChangedPasswordEvent = { user: User, type?: OtpChannel | OtpChannel[], }
declare module '@adonisjs/core/types' {
  interface EventsList {
    'user:registered': UserRegisteredEvent;
    'user:changed-password': UserChangedPasswordEvent
  }
}
