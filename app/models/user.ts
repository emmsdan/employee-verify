import { BaseModel, column, hasMany, hasOne } from '@adonisjs/lucid/orm'
import type { HasMany, HasOne } from '@adonisjs/lucid/types/relations'
import Alert from './alert.js'
import Employment from './employment.js'
import Wallet from './wallet.js'
import { DateTime } from 'luxon'

import hash from '@adonisjs/core/services/hash'
import { compose } from '@adonisjs/core/helpers'
import { withAuthFinder } from '@adonisjs/auth/mixins/lucid'
import Company from './company.js'
import CompanyTimezones from './timezone.js'

const AuthFinder = withAuthFinder(() => hash.use('scrypt'), {
  uids: ['email'],
  passwordColumnName: 'password',
})

export default class User extends compose(BaseModel, AuthFinder) {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string

  @column()
  declare email: string

  @column({ serializeAs: null })
  declare password: string

  @column()
  declare role: 'admin' | 'employer' | 'employee'

  @column()
  declare active: boolean

  @column()
  declare companyId?: number

  @column()
  declare detectionWindowDays: number

  @column()
  declare notifyOnVerification: boolean

  @column()
  declare profileVisible: boolean

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @hasMany(() => Employment,{
    foreignKey: 'companyId',
    localKey: 'companyId'
  })
  declare employments: HasMany<typeof Employment>

  @hasOne(() => Wallet, {
    foreignKey: 'ownerId',
    localKey: 'companyId'
  })
  declare wallet: HasOne<typeof Wallet>

  @hasOne(() => Company, {
    foreignKey: 'id',
    localKey: 'companyId'
  })
  declare company: HasOne<typeof Company>

  @hasMany(() => Alert, {
    foreignKey: 'companyId',
    localKey: 'companyId'
  })
  declare alerts: HasMany<typeof Alert>

  @hasMany(() => CompanyTimezones, {
    foreignKey: 'companyId',
    localKey: 'companyId'
  })
  declare timezones: HasMany<typeof CompanyTimezones>
}