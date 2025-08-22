import Alert from '#models/alert'
import type { HttpContext } from '@adonisjs/core/http'

export default class AlertController {
  async list({ auth }: HttpContext) {
    return await Alert.query().where('recipient_id', auth.user!.id).orderBy('created_at', 'desc')
  }

  async markRead({ params, auth }: HttpContext) {
    const alert = await Alert.query().where('id', params.id).where('recipient_id', auth.user!.id).firstOrFail()
    alert.read = true
    await alert.save()
    return alert
  }
}
