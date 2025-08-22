import { BaseModel, column, belongsTo, hasMany } from '@adonisjs/lucid/orm'

import Timezone from './timezone.js'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'
import Company from './company.js'
import User from './user.js'

export default class Employment extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare userId: number

  @column()
  declare companyId: number

  @column()
  declare type: 'fulltime' | 'parttime'

  @column()
  declare status: 'active' | 'terminated'

  @column.dateTime({ autoCreate: false })
  declare startDate: DateTime

  @column.dateTime({ autoCreate: false })
  declare endDate?: DateTime

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  @belongsTo(() => Company)
  declare company: BelongsTo<typeof Company>

  @hasMany(() => Timezone)
  declare timezones: HasMany<typeof Timezone>
}
