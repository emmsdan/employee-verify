import { BaseSchema } from '@adonisjs/lucid/schema'


export default class Employees extends BaseSchema {
  protected tableName = 'employees'

  public async up () {
    this.schema.createTable(this.tableName, (table) => {
  table.increments('id').primary()
  table.string('first_name').notNullable()
  table.string('last_name').notNullable()
  table.string('company_email').notNullable()
  table.string('national_id_hash').notNullable().unique()
  table.string('national_id_type').notNullable()
  table.jsonb('meta').nullable()
  table.timestamp('created_at', { useTz: true })
  table.timestamp('updated_at', { useTz: true })
    })
  }

  public async down () {
    this.schema.dropTable(this.tableName)
  }
}
