import type { HttpContext } from '@adonisjs/core/http'
import ApiKey from '#models/api_key'

export default class ApiKeyOrAuth {
  public async handle(ctx: HttpContext, next: () => Promise<void>) {
    const key = ctx.request.header('x-api-key')
    if (key) {
      const apiKey = await ApiKey.query().where({ key, active: true }).first()
      if (!apiKey) return ctx.response.unauthorized({ error: 'INVALID_API_KEY' })
      ctx.request['authBy'] = 'apiKey'
      ctx.request['companyId'] = apiKey.companyId
      return next()
    }
    await ctx.auth.use('api').authenticate()
    ctx.request['authBy'] = 'token'
    return next()
  }
}
