import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import Company from './company.js'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'

export default class CompanyTimezones extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare companyId: number

  @column()
  declare timezone: string

  @column()
  declare workStart?: string

  @column()
  declare workEnd?: string

  @column()
  declare employmentTypeDefault: 'fulltime' | 'parttime'

  @column()
  declare isPaidSlot: boolean

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @belongsTo(() => Company)
  declare company: BelongsTo<typeof Company>
}
