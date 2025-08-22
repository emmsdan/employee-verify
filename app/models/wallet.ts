import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import Transaction from '#models/transaction'
import type { HasMany } from '@adonisjs/lucid/types/relations'

export default class Wallet extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare ownerType: 'user' | 'company'

  @column()
  declare ownerId: number

  @column()
  declare balance: number

  @hasMany(() => Transaction)
  declare transactions: HasMany<typeof Transaction>
}
