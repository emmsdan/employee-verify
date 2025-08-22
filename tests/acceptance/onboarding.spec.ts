import { test } from '@japa/runner'
import User from '#models/user'
import Wallet from '#models/wallet'

// Onboarding: registration, OTP, fee/subscription, detection window

test.group('User Onboarding', (group) => {
  group.setup(async () => {
    // Clean up users and wallets
    await User.query().delete()
    await Wallet.query().delete()
  })

  test('registers user and sends OTP', async ({ client, assert }) => {
    const response = await client.post('/auth/register').json({
      email: 'test@rateme.ng',
      password: 'password',
      role: 'employee',
    })
    response.assertStatus(201)
    assert.include(response.body().message, 'Please verify OTP')
  })

  test('prevents login before OTP verification', async ({ client }) => {
    await User.create({ email: 'otp@rateme.ng', password: 'password', role: 'employee', active: false })
    const response = await client.post('/auth/login').json({
      email: 'otp@rateme.ng',
      password: 'password',
    })
    response.assertStatus(403)
  })

  test('enforces onboarding fee or subscription', async ({ client, assert }) => {
    const user = await User.create({ email: 'fee@rateme.ng', password: 'password', role: 'employee', active: true })
    await Wallet.create({ ownerType: 'employee', ownerId: user.id, balance: 0 })
    const login = await client.post('/auth/login').json({ email: 'fee@rateme.ng', password: 'password' })
    const token = login.body().token
    const response = await client.post('/employee/onboard').bearerToken(token).json({
      full_name: 'Test Employee',
      national_id_hash: 'a'.repeat(64),
      id_type: 'NIN',
      id_country: 'NG',
    })
    response.assertStatus(402)
    assert.include(response.body().error, 'Onboarding fee')
  })

  test('sets detection window', async ({ client }) => {
    const user = await User.create({ email: 'detect@rateme.ng', password: 'password', role: 'employee', active: true })
    const login = await client.post('/auth/login').json({ email: 'detect@rateme.ng', password: 'password' })
    const token = login.body().token
    const response = await client.put('/employee/settings/detection-window').bearerToken(token).json({ days: 45 })
    response.assertStatus(200)
    assert.equal(response.body().days, 45)
  })
})
