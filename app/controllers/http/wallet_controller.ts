
import Wallet from '#models/wallet'
import CreditTransaction from '#models/credit_transaction'
import type { HttpContext } from '@adonisjs/core/http'
import appConfig from '../../config/app.js'
import env from '#start/env'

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

  async packages(){
    return appConfig.creditPackages
  }

  async verifyPayment({ request, auth, response }: HttpContext) {
    const reference = request.input('reference')
    if (!reference) {
      return response.badRequest({ error: 'Reference is required' })
    }

    // Call Paystack API to verify payment
    const paystackSecretKey = env.get('PAYSTACK_SECRET_KEY')
    try {
      const verifyRes = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
        headers: {
          Authorization: `Bearer ${paystackSecretKey}`,
          'Content-Type': 'application/json',
        },
      })
      type PaystackVerifyResponse = {
        status: boolean
        message: string
        data?: {
          status: string
          amount: number
          reference: string
          [key: string]: any
        }
      }
      const verifyData = (await verifyRes.json()) as PaystackVerifyResponse
      if (!verifyData.status || !verifyData.data || verifyData.data.status !== 'success') {
        return response.badRequest({ error: 'Payment not successful', details: verifyData })
      }

      // Payment is successful, update wallet and create transaction
      const amount = Number(verifyData.data.amount) // Paystack returns kobo
      const planId = verifyData.data.metadata?.plan_id
      let creditInfo = appConfig.creditPackages?.find((item) => item.id === planId)
      if(!creditInfo && !planId && amount >= appConfig.minCreditPurchase) {
        creditInfo = {
          id: 'standard',
          name: 'Standard Package',
          price: appConfig.minCreditPurchase,
          credits: (amount / 100) / appConfig.pricePerCredit,
          savings: "",
          popular: false
        }
      }
      if (!verifyData.data.metadata || !creditInfo || amount < creditInfo?.price) {
        throw new Error('Payment not valid')
      }
      const wallet = await Wallet.findByOrFail('owner_id', auth.user!.companyId)
      wallet.balance += creditInfo.credits
      wallet.totalCredits += (creditInfo.credits)

      await wallet.save()
      const trans = await CreditTransaction.create({
        walletId: wallet.id,
        amount: amount / 100,
        type: 'purchase',
        reference: reference,
        metadata: verifyData.data,
        credit: creditInfo.credits
      })
      return {
        success: true,
        walletBalance: wallet,
        transaction: trans,
        creditInfo
      }
    } catch (err: any) {
      return response.internalServerError({ error: 'Payment verification failed', details: err?.message || String(err) })
    }
  }
}
