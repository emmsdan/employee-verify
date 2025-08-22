import { BaseSeeder } from '@adonisjs/lucid/seeders'
import User from '#models/user'

export default class UserSeeder extends BaseSeeder {
  public async run () {
    await User.updateOrCreate(
      { email: 'user1@rateme.ng' },
      {
        name: 'User One',
        email: 'user1@rateme.ng',
        password: 'user123',
        role: 'employee',
        active: true,
        detectionWindowDays: 60,
        notifyOnVerification: true,
        profileVisible: true,
      }
    )
    await User.updateOrCreate(
      { email: 'user2@rateme.ng' },
      {
        name: 'User Two',
        email: 'user2@rateme.ng',
        password: 'user123',
        role: 'employer',
        active: true,
        detectionWindowDays: 60,
        notifyOnVerification: true,
        profileVisible: true,
      }
    )
  }
}
