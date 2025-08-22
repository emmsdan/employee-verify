import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'users'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.string('name').notNullable()
      table.string('email', 254).notNullable().unique()
      table.string('password').notNullable()
      table.enum('role', ['admin', 'employer', 'employee']).notNullable().defaultTo('employer')
      table.integer('company_id').unsigned().references('companies.id').onDelete('SET NULL')
      table.integer('detection_window_days').notNullable().defaultTo(60)
      table.boolean('notify_on_verification').notNullable().defaultTo(true)
      table.boolean('profile_visible').notNullable().defaultTo(true)
      table.timestamp('created_at', { useTz: true })
      table.timestamp('updated_at', { useTz: true })
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}