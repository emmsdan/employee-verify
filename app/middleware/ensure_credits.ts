import type { HttpContext } from '@adonisjs/core/http'
import Wallet from '#models/wallet'
import EmploymentVerification from '#models/employment_verification';
import Subscription from '#models/subscription';
import appConfig from '../config/app.js';

export default class EnsureCreditsMiddleware {
    public async handle(ctx: HttpContext, next: () => Promise<void>, options: {
      credit: number,
      bySize: boolean
      objectKey: string
    }) {
      let min = options?.credit ?? 2
      let bySize = options?.bySize ?? false
      let objectKey = options?.objectKey ?? 'employees'
      const companyId = ctx.auth.user?.companyId
        const objectSize = ctx.request.input(objectKey ?? 'employees') || []
      const verificationFee = objectSize?.length * appConfig.feePerVerification 

      if (!companyId || !min) {
        return ctx.response.unauthorized({ error: 'No company context for user.' })
      }


      const wallet = await Wallet.query().where({ ownerType: 'company', ownerId: companyId }).first()
      const subscription = await Subscription.query().where({ ownerType: 'company', ownerId: companyId, status: 'active' }).first()
      if (!subscription) {
        if (!wallet || wallet.balance < verificationFee) {
          return ctx.response.paymentRequired({ 
            error:
            `Insufficient credits or active subscription required. You need ${verificationFee - (wallet?.balance ?? 0)} more credits.`, 
            status: 'payment_required',
            wallet
           })
        }
        wallet.balance -= verificationFee
        await wallet.save()
      }

      if (!subscription) {
        const thisMonth = new Date().getMonth()
        const verifications = await EmploymentVerification.query().where('companyId', companyId).whereRaw('extract(month from created_at) = ?', [thisMonth + 1]).count('* as c')
        if (verifications[0].$extras.c >= 1) {
          return ctx.response.paymentRequired({ error: 'Free plan allows only 1 verification per month.', status: 'payment_required' })
        }
      }
      if (!wallet || wallet.balance < min)
        return ctx.response.paymentRequired({ error: 'INSUFFICIENT_CREDITS' })
      await next()
    }
}
