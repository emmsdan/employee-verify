import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import Wallet from './wallet.js'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'

export default class CreditTransaction extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare walletId: number

  @column()
  declare type: 'purchase' | 'usage' | 'adjustment' | 'bonus'

  @column()
  declare amount: number

  @column()
  declare credit: number

  @column()
  declare reference?: string

  @column()
  declare metadata?: any

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @belongsTo(() => Wallet)
  declare wallet: BelongsTo<typeof Wallet>
}
