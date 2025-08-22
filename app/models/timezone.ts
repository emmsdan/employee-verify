import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import Employment from './employment.js'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'

export default class Timezone extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare employmentId: number

  @column()
  declare timezone: string

  @column()
  declare workingHours: string

  @belongsTo(() => Employment)
  declare employment: BelongsTo<typeof Employment>
}
