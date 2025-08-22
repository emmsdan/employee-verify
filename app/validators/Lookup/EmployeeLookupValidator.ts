import vine from '@vinejs/vine'

export const EmployeeLookupValidator = vine.compile(
  vine.object({
    national_id_hash: vine.string().fixedLength(64), // sha256 hex
    id_type: vine.enum(['NIN', 'BVN', 'SSN', 'OTHER']),
    id_country: vine.string().fixedLength(2),
  })
)
