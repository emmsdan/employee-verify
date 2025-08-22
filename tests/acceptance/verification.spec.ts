import { test } from '@japa/runner'
import User from '#models/user'
import Wallet from '#models/wallet'
import EmploymentVerification from '#models/employment_verification'

// Verification: credits, plan, AI, notifications

test.group('Verification', (group) => {
  group.setup(async () => {
    await User.query().delete()
    await Wallet.query().delete()
    await EmploymentVerification.query().delete()
  })

  test('blocks verification if insufficient credits', async ({ client, assert }) => {
    const user = await User.create({ email: 'verify@rateme.ng', password: 'password', role: 'employer', active: true })
    await Wallet.create({ ownerType: 'company', ownerId: user.id, balance: 0 })
    const login = await client.post('/auth/login').json({ email: 'verify@rateme.ng', password: 'password' })
    const token = login.body().token
    const response = await client.post('/verification/request').bearerToken(token).json({ employee_id: 1 })
    response.assertStatus(402)
    assert.include(response.body().error, 'credits')
  })

  test('enforces plan verification limit', async ({ client, assert }) => {
    // ...setup for free plan, 1 verification/month
  })

  test('AI risk scoring is included in verification', async ({ client }) => {
    // ...simulate verification and check AI result in response/alert
  })
})
