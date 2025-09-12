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
            `Insufficient credits or active subscription. You need ${verificationFee - (wallet?.balance ?? 0)} more credits.`, 
            status: 'payment_required',
            wallet
           })
        }
      }
      if (!wallet || wallet.balance < min)
        return ctx.response.paymentRequired({ error: 'Insufficient credits or active subscription.' })
      await next()
    }
}
