import { BaseModel, column } from '@adonisjs/lucid/orm'
import { DateTime } from 'luxon'

export default class AiAuditLog extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare employeeId: number

  @column()
  declare context: any

  @column()
  declare score: string

  @column()
  declare suggestion: string

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime
}
