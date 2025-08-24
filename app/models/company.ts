import { BaseModel, column, hasMany, hasOne } from '@adonisjs/lucid/orm'
import Alert from './alert.js'
import Employment from './employment.js'
import Wallet from './wallet.js'
import type { HasMany, HasOne } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'
import User from './user.js'

export default class Company extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string

  @column()
  declare email: string

  @column()
  declare primaryEmploymentType: string

  @column()
  declare industry?: string

  @column()
  declare freeTimezoneSlots: number

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @hasOne(() => Wallet)
  declare wallet: HasOne<typeof Wallet>

  @hasMany(() => Alert)
  declare alerts: HasMany<typeof Alert>

  @hasMany(() => User)
  declare users: HasMany<typeof User>
}
