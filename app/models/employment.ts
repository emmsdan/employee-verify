
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import Company from './company.js'
import Employee from './employee.js'
import Timezone from './timezone.js'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'
import Alert from './alert.js'

export default class Employment extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare companyId: number

  @column()
  declare employeeId: number

  @column()
  declare status: 'active' | 'terminated' | 'pending'

  @column.date({ autoCreate: false })
  declare startDate: DateTime

  @column.date({ autoCreate: false })
  declare endDate?: DateTime

  @column()
  declare jobType?: 'fulltime' | 'parttime' | string

  @column()
  declare companyTimezoneId?: number

  @column()
  declare isVerified: boolean

  @column.dateTime()
  declare verifiedAt?: DateTime

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @belongsTo(() => Company)
  declare company: BelongsTo<typeof Company>

  @belongsTo(() => Employee)
  declare employee: BelongsTo<typeof Employee>

  @belongsTo(() => Alert, { foreignKey: 'employeeId', localKey: 'employeeId' })
  declare alert: BelongsTo<typeof Alert>

  @belongsTo(() => Timezone, { foreignKey: 'companyTimezoneId' })
  declare timezone: BelongsTo<typeof Timezone>
}
