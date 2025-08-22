import vine from '@vinejs/vine'

export const WalletSpendValidator = vine.compile(
  vine.object({
    amount: vine.number().positive().min(1),
    description: vine.string().trim().optional(),
  })
)
