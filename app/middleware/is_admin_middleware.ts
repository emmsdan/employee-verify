import type { HttpContext } from '@adonisjs/core/http'

export default class IsAdminMiddleware {
  async handle(ctx: HttpContext, next: () => Promise<void>) {
    if (!ctx.auth?.user || ctx.auth?.user?.role !== 'admin') {
      return ctx.response.unauthorized({ error: 'Admin access only' })
    }
    await next()
  }
}
