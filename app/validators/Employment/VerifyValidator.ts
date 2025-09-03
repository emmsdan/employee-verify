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
