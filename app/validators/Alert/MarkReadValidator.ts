import vine from '@vinejs/vine'

export const MarkReadValidator = vine.compile(
  vine.object({
    read: vine.boolean(),
  })
)
