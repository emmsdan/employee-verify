import { BaseSeeder } from '@adonisjs/lucid/seeders'
import User from '#models/user'

export default class AdminSeeder extends BaseSeeder {
  public async run () {
    await User.updateOrCreate(
      { email: 'admin@rateme.ng' },
      {
        name: 'Admin',
        email: 'admin@rateme.ng',
        password: 'admin123',
        role: 'admin',
        active: true,
        detectionWindowDays: 60,
        notifyOnVerification: true,
        profileVisible: true,
      }
    )
  }
}
