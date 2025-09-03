import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import CreditTransaction from './credit_transaction.js'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'

export default class CreditWallet extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare ownerType: 'company' | 'employee'

  @column()
  declare ownerId: number

  @column()
  declare balance: number

  @column()
  declare totalCredits: number

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @hasMany(() => CreditTransaction)
  declare creditTransactions: HasMany<typeof CreditTransaction>
}
