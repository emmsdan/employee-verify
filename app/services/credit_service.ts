import Database from '@ioc:Adonis/Lucid/Database'
import CreditWallet from '#models/credit_wallet'
import CreditTransaction from '#models/credit_transaction'

export default class CreditService {
  static async getOrCreateWallet(ownerType: 'company' | 'employee', ownerId: number) {
    let wallet = await CreditWallet.query().where({ ownerType, ownerId }).first()
    if (!wallet) wallet = await CreditWallet.create({ ownerType, ownerId, balance: 0 })
    return wallet
  }

  /** Spend credits atomically; throws on insufficient balance */
  static async spend(ownerType: 'company' | 'employee', ownerId: number, amount: number, metadata: any = {}) {
    if (amount <= 0) throw new Error('amount must be positive')
    return await Database.transaction(async (trx) => {
      const wallet = await this.getOrCreateWallet(ownerType, ownerId)
      await wallet.useTransaction(trx).refresh()
      if (wallet.balance < amount) throw new Error('INSUFFICIENT_CREDITS')
      wallet.balance -= amount
      await wallet.save()
      await CreditTransaction.create({
        walletId: wallet.id,
        type: 'usage',
        amount: -amount,
        metadata,
      }, { client: trx })
      return wallet
    })
  }

  static async add(ownerType: 'company' | 'employee', ownerId: number, amount: number, type: 'purchase'|'bonus'|'adjustment'='purchase', metadata: any = {}) {
    if (amount <= 0) throw new Error('amount must be positive')
    return await Database.transaction(async (trx) => {
      const wallet = await this.getOrCreateWallet(ownerType, ownerId)
      await wallet.useTransaction(trx).refresh()
      wallet.balance += amount
      await wallet.save()
      await CreditTransaction.create({
        walletId: wallet.id,
        type,
        amount,
        metadata,
      }, { client: trx })
      return wallet
    })
  }
}
