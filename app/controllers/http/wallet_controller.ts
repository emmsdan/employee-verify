
import Wallet from '#models/wallet'
import CreditTransaction from '#models/credit_transaction'
import type { HttpContext } from '@adonisjs/core/http'

export default class WalletController {
  async balance({ auth }: HttpContext) {
    return await Wallet.findByOrFail('owner_id', auth.user!.id)
  }

  async topup({ request, auth }: HttpContext) {
    const wallet = await Wallet.findByOrFail('owner_id', auth.user!.id)
    const amount = request.input('amount')
    wallet.balance += amount
    await wallet.save()
    await CreditTransaction.create({
      walletId: wallet.id,
      amount,
      type: 'purchase',
      reference: 'Wallet Topup',
    })
    return wallet
  }

  async spend({ request, auth, response }: HttpContext) {
    const wallet = await Wallet.findByOrFail('owner_id', auth.user!.id)
    const amount = request.input('amount')
    if (wallet.balance < amount) {
      return response.paymentRequired({ error: 'Insufficient credits' })
    }
    wallet.balance -= amount
    await wallet.save()
    await CreditTransaction.create({
      walletId: wallet.id,
      amount,
      type: 'usage',
      reference: request.input('description', 'Service charge'),
    })
    return wallet
  }

  async history({ auth }: HttpContext) {
    const wallet = await Wallet.findByOrFail('owner_id', auth.user!.id)
    return await CreditTransaction.query().where('wallet_id', wallet.id).orderBy('created_at', 'desc')
  }
}
