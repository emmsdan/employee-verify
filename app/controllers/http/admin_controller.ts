import AdminConfig from '#models/admin_config'
import type { HttpContext } from '@adonisjs/core/http'

export default class AdminController {
  /**
   * @configs
   * @description Get all admin config
   * @responseBody 200 - { "data": "<Review[]>.with(reviewer).paginated()", "meta": {} }
   * @responseBody 500 - Error fetching data
   */
  async configs() {
    const data = await AdminConfig.all()
    return {
      data, message: "successfully retured"
    }
  }

/**
   * @updateConfig
   * @description update config by id
   * @paramPath id - config id
   * @requestBody {  "value": "string" }
   * @responseBody 500 - Error fetching data
   */
  async updateConfig({ request, params }: HttpContext) {
    const config = await AdminConfig.findOrFail(params.id)
    config.value = request.input('value')
    await config.save()
    return { data: config}
  }
}
