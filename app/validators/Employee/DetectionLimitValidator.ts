import vine from '@vinejs/vine'

export const DetectionLimitValidator = vine.compile(
  vine.object({
    days: vine.number().min(0).max(180),
  })
)
