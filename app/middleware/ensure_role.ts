import type { HttpContext } from '@adonisjs/core/http'

export default function EnsureRole(roles: Array<'admin'|'employer'|'employee'> = []) {
  return class EnsureRoleMiddleware {
    public async handle(ctx: HttpContext, next: () => Promise<void>) {
      const user = ctx.auth.user
      if (!user || (roles.length && !roles.includes(user.role as any))) {
        return ctx.response.forbidden({ error: 'ROLE_FORBIDDEN' })
      }
      await next()
    }
  }
}
