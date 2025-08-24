import type { HttpContext } from '@adonisjs/core/http'

export default class PageController {
  /**
   * @configs
   * @description Get all admin config
   * @responseBody 200 - { "data": "<Review[]>.with(reviewer).paginated()", "meta": {} }
   * @responseBody 500 - Error fetching data
   */
  async loadPageDynamically({ request, inertia, }: HttpContext) {
    try {
      // Remove leading slash and trailing slash if present
      let path = request.url().replace(/^\//, '').replace(/\/$/, '')
      if (!path) path = 'page' // fallback for root
      return await inertia.render(`${path}/page`, {
        path
      })
    } catch (e) {
      return await inertia.render(`errors/not_found`)
    }
  }

  async loadDashboardPageDynamically(ctx: HttpContext){
    try {
      // Remove leading slash and trailing slash if present
      let path = ctx.request.url().replace(/^\//, '').replace(/\/$/, '')
      if (!path) path = 'dashboard' // fallback for root
      const user = ctx.auth.user
      user?.load('company')
      user?.load('wallet')
      user?.load('alerts')

      return await ctx.inertia.render(`${path}/page`, {
        path,
        user: user
      })
    } catch (e) {
      return await ctx.inertia.render(`errors/not_found`)
    }
  }
}
