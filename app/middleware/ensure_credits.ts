import type { HttpContext } from '@adonisjs/core/http'
import CreditWallet from '#models/wallet'

export default function EnsureCredits(min = 1) {
  return class EnsureCreditsMiddleware {
    public async handle(ctx: HttpContext, next: () => Promise<void>) {
      const ownerType = 'company'
      const ownerId = ctx.request['companyId']
      const wallet = await CreditWallet.query().where({ ownerType, ownerId }).first()
      if (!wallet || wallet.balance < min)
        return ctx.response.paymentRequired({ error: 'INSUFFICIENT_CREDITS' })
      await next()
    }
  }
}
