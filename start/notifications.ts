import emitter from '@adonisjs/core/services/emitter'
const SendVerificationEmail = () => import('#listeners/send_verification_email')

emitter.on('user:registered', [SendVerificationEmail, 'handle'])
emitter.on('user:changed-password', [SendVerificationEmail, 'changePassword'])