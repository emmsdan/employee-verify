import vine from '@vinejs/vine'

export const VerifyEmploymentValidator = vine.compile(
  vine.object({
    employee_id: vine.number().positive(),
    job_type: vine.enum(['fulltime', 'parttime']),
    company_timezone_id: vine.number().positive().nullable().optional(),
    start_date: vine.string().regex(/^\d{4}-\d{2}-\d{2}$/), // ISO date
  })
)
