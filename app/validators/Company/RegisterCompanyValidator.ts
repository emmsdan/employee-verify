import vine from '@vinejs/vine'

export const RegisterCompanyValidator = vine.compile(
    vine.object({
        companyName: vine.string().trim().minLength(2),
        employmentType: vine.enum(['fulltime', 'parttime']),
        email: vine.string().email(),
        timezones: vine.array(vine.string()),
        detectionDuration: vine.string().regex(/^\d+$/),
        acceptTerms: vine.boolean(),
    })
)
