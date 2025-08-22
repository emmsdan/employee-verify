import vine from '@vinejs/vine'

export const OnboardValidator = vine.compile(
  vine.object({
    full_name: vine.string().trim().minLength(3),
    national_id_hash: vine.string().fixedLength(64),
    id_type: vine.enum(['NIN','BVN','SSN','OTHER']),
    id_country: vine.string().fixedLength(2),
    photo_url: vine.string().url().optional(),
  })
)
