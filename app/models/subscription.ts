import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import Plan from './plan.js'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'

export default class Subscription extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare ownerType: 'company' | 'employee'

  @column()
  declare ownerId: number

  @column()
  declare planId: number

  @column()
  declare status: 'active' | 'past_due' | 'canceled' | 'incomplete'

  @column.dateTime()
  declare currentPeriodStart: DateTime

  @column.dateTime()
  declare currentPeriodEnd: DateTime

  @column()
  declare autoRenew: boolean

  @column()
  declare creditsRollover: boolean

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @belongsTo(() => Plan)
  declare plan: BelongsTo<typeof Plan>
}
