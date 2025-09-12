import vine from '@vinejs/vine'

export const RegisterValidator = vine.compile(
    vine.object({
        companyName: vine.string().trim().minLength(2),
        fullName: vine.string().trim().minLength(3),
        employmentType: vine.enum(['fulltime', 'parttime']),
        email: vine.string().email(),
        timezones: vine.array(vine.string()),
        detectionDuration: vine.number().min(1).max(12),
        acceptTerms: vine.boolean(),
        password: vine.string().minLength(8).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@#$@.\-!%*?&]{8,}$/),
        confirmPassword: vine.string().minLength(8).sameAs('password'),
    })
)

export const ForgotPasswordValidator = vine.compile(
    vine.object({
        email: vine.string().email(),
        phone: vine.string().minLength(10).maxLength(15).optional(),
    })
)

export const ResetPasswordValidator = vine.compile(
    vine.object({
        email: vine.string().email(),
        phone: vine.string().minLength(10).maxLength(15).optional(),
        otp: vine.string().minLength(6),
        password: vine.string().minLength(8).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@#$@.\-!%*?&]{8,}$/),
    })
)