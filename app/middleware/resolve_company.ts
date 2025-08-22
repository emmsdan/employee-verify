import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'

export default class ResolveCompany {
  public async handle(ctx: HttpContext, next: () => Promise<void>) {
    if (ctx.request['companyId']) return next()
    const user = ctx.auth.user as User
    if (!user?.companyId) return ctx.response.forbidden({ error: 'NO_COMPANY_CONTEXT' })
    ctx.request['companyId'] = user.companyId
    return next()
  }
}
