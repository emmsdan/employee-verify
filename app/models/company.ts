import { BaseModel, column, hasMany, hasOne } from '@adonisjs/lucid/orm'
import Alert from './alert.js'
import Employment from './employment.js'
import Wallet from './wallet.js'
import type { HasMany, HasOne } from '@adonisjs/lucid/types/relations'


export default class Company extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string

  @column()
  declare registration_number: string

  @column()
  declare email: string

  @hasMany(() => Employment)
  declare employments: HasMany<typeof Employment>

  @hasOne(() => Wallet)
  declare wallet: HasOne<typeof Wallet>

  @hasMany(() => Alert)
  declare alerts: HasMany<typeof Alert>
}
