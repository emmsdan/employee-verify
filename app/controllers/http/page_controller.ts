import Alert from '#models/alert'
import Employment from '#models/employment'
import type { HttpContext } from '@adonisjs/core/http'
import appConfig from '../../config/app.js'
import env from '#start/env'
import CreditTransaction from '#models/credit_transaction'

export default class PageController {
  /**
   * @configs
   * @description Get all admin config
   * @responseBody 200 - { "data": "<Review[]>.with(reviewer).paginated()", "meta": {} }
   * @responseBody 500 - Error fetching data
   */
  async loadPageDynamically({ request, inertia, auth }: HttpContext) {
    try {
      // Remove leading slash and trailing slash if present
      let path = request.url().replace(/^\//, '').replace(/\/$/, '')
      if (!path) path = 'page' // fallback for root
      const user = auth.user
      if (user) {
        await user.load('company')
        await user.load('wallet')
      }
      return await inertia.render(`${path}/page`, {
        path,
        user
      })
    } catch (e) {
      return await inertia.render(`errors/not_found`)
    }
  }

  async loadDashboardPageDynamically(ctx: HttpContext) {
      // Remove leading slash and trailing slash if present
      let path = ctx.request.url().replace(/^\//, '').replace(/\/$/, '')
      if (!path) path = 'dashboard' // fallback for root

      const user = ctx.auth?.user
      if (user) {
        await user.load('company')
        await user.load('wallet')
      }
      return await ctx.inertia.render(`${path}/page`, {
        path,
        user
      })
  }
  async loadDashboardPage(ctx: HttpContext) {
    try {
      const data = await this.dashboardPage(ctx) as any

      data.path = 'dashboard'
      return await ctx.inertia.render(`dashboard/page`, data)
    } catch (e) {
      ctx.logger.error(e)
      return await ctx.inertia.render(`errors/not_found`)
    }
  }
  async loadDashboardWalletPage(ctx: HttpContext) {
      const data = await this.dashboardPage(ctx) as any

      data.path = 'dashboard/wallet'
      data.packages = appConfig.creditPackages
      data.pricePerCredit = appConfig.pricePerCredit
      data.paystackPublicKey = env.get('PAYSTACK_PUBLIC_KEY')
      data.transactions = await this.getUserTransactions(data.user.wallet.id)
      return await ctx.inertia.render(`dashboard/wallet/page`, data)
  }
  
  async loadEmployeesPage(ctx: HttpContext) {
      const data = await this.employeesDashboardPage(ctx) as any

      data.path = 'dashboard/employees'
      return await ctx.inertia.render(`dashboard/employees/page`, data)
    
  }

  async dashboardPage(ctx: HttpContext,) {
    await ctx.auth.authenticate()

    const user = ctx.auth.user
    if (user) {
      await user.load('company')
      await user.load('wallet')
    }

    // Compute stats
    let activeEmployments = 0
    let recentVerifications: any = []
    let recentAlerts: any = []
    let totalVerifications = 0
    let totalEmployees = 0
    let totalAlerts = 0
    let riskAlerts = 0
    let walletBalance = user?.wallet?.balance || 0
    let totalCredits = user?.wallet?.totalCredits || 0

    if (user?.companyId) {
      // Active employments: employments for this company with status 'active'
      activeEmployments = Number((await Employment.query().where('company_id', user.companyId).where('status', 'active').count('* as total'))[0]?.$extras.total || 0)

      // Verifications: employments for this company where is_verified = true
      const verificationsData = await Employment.query()
        .where('company_id', user.companyId)
        .where('is_verified', true)
        .orderBy('created_at', 'desc')
        .paginate(1, 3)
      const vData = verificationsData.serialize()
      recentVerifications = vData.data
      totalVerifications = vData.meta.total

      // Total employees: unique employee_ids for this company
      totalEmployees = Number((await Employment.query().where('company_id', user.companyId).countDistinct('employee_id as total'))[0]?.$extras.total || 0)

      // Alerts: total alerts for this company
      const alertsData = await Alert.query().where('company_id', user.companyId).paginate(1, 3)
      const aData = alertsData.serialize()
      totalAlerts = aData.meta.total
      recentAlerts = aData.data

      // Risk alerts: alerts for this company with type 'risk' (if such a field exists)
      try {
        riskAlerts = Number((await Alert.query().where('company_id', user.companyId).where('alertType', 'duplicate_employment_detected').count('* as total'))[0]?.$extras.total || 0)
      } catch (e) {
        riskAlerts = 0
      }
    }

    const stats = {
      activeEmployments,

      totalVerifications,
      totalEmployees,
      walletBalance,
      totalAlerts,
      totalRiskAlerts: riskAlerts,
      totalCredits
    }

    return {
      user, 
      stats,
      recentAlerts,
      recentVerifications
    }
  }

  async employeesDashboardPage(ctx: HttpContext) {
    const user = ctx.auth.user
    if (user) {
      await user.load('company')
      await user.load('wallet')
    }

    // Compute stats
    let activeEmployments = 0
    let employees: any = []
    let recentAlerts: any = []
    let totalVerifications = 0
    let totalEmployees = 0
    let totalAlerts = 0
    let riskAlerts = 0
    let walletBalance = user?.wallet?.balance || 0

    if (user?.companyId) {
      // Active employments: employments for this company with status 'active'
      totalEmployees = Number((await Employment.query().where('company_id', user.companyId).count('* as total'))[0]?.$extras.total || 0)

      // Verifications: employments for this company where is_verified = true
      const verificationsData = await Employment.query()
        .where('company_id', user.companyId)
        .orderBy('created_at', 'desc')
        .where('is_verified', true)
        .paginate(1, 3)
      const vData = verificationsData.serialize()
      totalVerifications = vData.meta.total

      // Total employees: unique employee_ids for this company
      const employData = await Employment.query()
        .where('company_id', user.companyId)
        .where('status', 'active')
        .preload('employee')
        .preload('alert')
        .preload('company')
        .paginate(1, 50)
      const eData = employData.serialize()
      activeEmployments = eData.meta.total || 0;
      employees = eData.data

      // Alerts: total alerts for this company
      const alertsData = await Alert.query().where('company_id', user.companyId).paginate(1, 3)
      const aData = alertsData.serialize()
      totalAlerts = aData.meta.total
      recentAlerts = aData.data

      // Risk alerts: alerts for this company with type 'risk' (if such a field exists)
      const riskAlertsData = await Alert.query().where('company_id', user.companyId).where('alertType', 'duplicate_employment_detected').paginate(1, 3)
      const rData = riskAlertsData.serialize()
      riskAlerts = rData.meta.total || 0
    }

    const stats = {
      activeEmployments,

      totalVerifications,
      totalEmployees,
      walletBalance,
      totalAlerts,
      totalRiskAlerts: riskAlerts,
      pendingVerifications: totalEmployees - totalVerifications
    }

    return {
      user, stats,
      recentAlerts,
      employees
    }
  }

  async getUserTransactions(walletId: string){
    const transactions = await CreditTransaction.query()
    .where('wallet_id', walletId)
    .select('id', 'amount', 'created_at', 'credit', 'reference', 'type')
    .orderBy('created_at', 'desc')
    .limit(30)
    return transactions
  }
}
