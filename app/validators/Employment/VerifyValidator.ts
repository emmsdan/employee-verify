import nationalIdTypes from '#inertia/stores/nationalIdTypes'
import vine from '@vinejs/vine'

export const VerifyEmploymentValidator = vine.compile(
  vine.object({
    employee_id: vine.number().positive(),
    first_name: vine.string().trim().minLength(1).optional(),
    last_name: vine.string().trim().minLength(1).optional(),
    company_email: vine.string().email().optional(),
    national_id_type: vine.string().trim().optional(),
    national_id_hash: vine.string().trim().optional(),
    job_type: vine.enum(['fulltime', 'parttime']),
    company_timezone_id: vine.number().positive().nullable().optional(),
    start_date: vine.string().regex(/^\d{4}-\d{2}-\d{2}$/), // ISO date
  })
)

export const BulkVerifyEmploymentValidator = vine.compile(
  vine.object({
    employees: vine.array(vine.object({
      firstName: vine.string().trim().minLength(1),
      lastName: vine.string().trim().minLength(1),
      companyEmail: vine.string().email().optional(),
      startDate: vine.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(), // ISO date
      nationalId: vine.string().trim(),
      nationalIdType: vine.enum(nationalIdTypes.map(v => v.value)),
    }))
  })
)
