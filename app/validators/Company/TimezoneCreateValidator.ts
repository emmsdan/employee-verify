import vine from '@vinejs/vine'

export const TimezoneCreateValidator = vine.compile(
  vine.object({
    timezone: vine.string().trim().minLength(3),
    work_start: vine.string().optional().regex(/^\d{2}:\d{2}$/), // HH:MM
    work_end: vine.string().optional().regex(/^\d{2}:\d{2}$/),
    employment_type_default: vine.enum(['fulltime', 'parttime']).optional(),
  })
)
