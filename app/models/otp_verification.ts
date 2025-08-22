import { BaseModel, column } from '@adonisjs/lucid/orm'
import { DateTime } from 'luxon'

export default class OtpVerification extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare userId: number

  @column()
  declare email: string

  @column()
  declare otp: string

  @column()
  declare expiresAt: DateTime

  @column()
  declare verified: boolean

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime
}
