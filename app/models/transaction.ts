import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import Wallet from './wallet.js'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'

export default class Transaction extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare walletId: number

  @column()
  declare type: 'credit' | 'debit'

  @column()
  declare amount: number

  @column()
  declare description: string

  @belongsTo(() => Wallet)
  declare wallet: BelongsTo<typeof Wallet>
}
