import { BaseModel, column } from '@adonisjs/lucid/orm'

export default class SubscriptionPlan extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: 'Free' | 'Basic' | 'Premium'

  @column()
  declare monthlyCost: number

  @column()
  declare includedCredits: number

  @column()
  declare features: any
}
