import vine from '@vinejs/vine'
import nationalIdTypes from "../../../inertia/stores/nationalIdTypes.js"
export const OnboardValidator = vine.compile(
  vine.object({
    full_name: vine.string().trim().minLength(3),
    national_id_hash: vine.string().fixedLength(64),
    id_type: vine.enum(nationalIdTypes.map(v=>v.value)),
    id_country: vine.string().fixedLength(2),
    photo_url: vine.string().url().optional(),
  })
)

export const bulkAddValidator = vine.compile(
  vine.object({
    employees: vine.array(vine.object({
      nationalId: vine.string().trim().minLength(3),
      firstName: vine.string().trim().minLength(3),
      lastName: vine.string().trim().minLength(3),
      companyEmail: vine.string().email({ allow_underscores: true, allow_display_name: true }),
      nationalIdType: vine.enum(nationalIdTypes.map(v=>v.value)),
      photoUrl: vine.string().url().optional(),
    }))
  })
)
