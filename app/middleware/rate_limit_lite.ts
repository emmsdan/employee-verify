import type { HttpContext } from '@adonisjs/core/http'

const BUCKET: Record<string, { count: number, reset: number }> = {}

export default class RateLimitLite {
  public async handle(ctx: HttpContext, next: () => Promise<void>) {
    const key = ctx.request.header('x-api-key') ?? ctx.auth?.user?.id?.toString() ?? 'public'
    const now = Date.now()
    const slot = BUCKET[key] ?? { count: 0, reset: now + 60_000 }
    if (now > slot.reset) { slot.count = 0; slot.reset = now + 60_000 }
    slot.count++
    BUCKET[key] = slot
    if (slot.count > 120) return ctx.response.tooManyRequests({ error: 'RATE_LIMITED', resetInMs: slot.reset - now })
    await next()
  }
}
