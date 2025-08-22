import vine from '@vinejs/vine'

export const UpdateConfigValidator = vine.compile(
  vine.object({
    value: vine.string(),
  })
)
