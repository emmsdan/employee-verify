import { test } from '@japa/runner'
import User from '#models/user'
import AccountSuspension from '#models/account_suspension'

// Admin: stats, approve/reject, suspension

test.group('Admin', (group) => {
  group.setup(async () => {
    await User.query().delete()
    await AccountSuspension.query().delete()
  })

  test('admin can suspend account', async ({ client, assert }) => {
    const admin = await User.create({ email: 'admin@rateme.ng', password: 'password', role: 'admin', active: true })
    const login = await client.post('/auth/login').json({ email: 'admin@rateme.ng', password: 'password' })
    const token = login.body().token
    const response = await client.post('/admin/suspend').bearerToken(token).json({ userId: 2, reason: 'fraud', until: '2099-01-01T00:00:00Z' })
    response.assertStatus(200)
    assert.isTrue(response.body().ok)
  })

  test('admin can view stats', async ({ client }) => {
    // ...simulate and check stats endpoint
  })
})
