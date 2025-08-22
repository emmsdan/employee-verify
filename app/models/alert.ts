import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import Employee from './employee.js'
import Company from './company.js'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'

export default class Alert extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare recipientType: 'company' | 'employee'

  @column()
  declare recipientId: number

  @column()
  declare employeeId?: number

  @column()
  declare companyId?: number

  @column()
  declare alertType: 'employee_verified' | 'verification_attempt' | 'duplicate_employment_detected' | 'employment_status_alert'

  @column()
  declare read: boolean

  @column()
  declare payload?: any

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @belongsTo(() => Employee)
  declare employee: BelongsTo<typeof Employee>

  @belongsTo(() => Company)
  declare company: BelongsTo<typeof Company>
}
