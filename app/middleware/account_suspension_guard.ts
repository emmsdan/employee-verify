import type { HttpContext } from '@adonisjs/core/http'
import AccountSuspension from '#models/account_suspension'
import { DateTime } from 'luxon'

export default class AccountSuspensionGuard {
  public async handle(ctx: HttpContext, next: () => Promise<void>) {
    const user = ctx.auth?.user
    if (!user) return next()
    const suspension = await AccountSuspension.query().where('userId', user.id).where('until', '>', DateTime.now().toSQL()).first()
    if (suspension) {
      return ctx.response.forbidden({ error: 'Account suspended', reason: suspension.reason, until: suspension.until })
    }
    await next()
  }
}
