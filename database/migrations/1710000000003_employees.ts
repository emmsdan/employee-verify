import { BaseSchema } from '@adonisjs/lucid/schema'


export default class Employees extends BaseSchema {
  protected tableName = 'employees'

  public async up () {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.string('full_name').notNullable()
      table.string('photo_url').nullable()
      table.string('national_id_hash').notNullable().unique()
      table.enum('id_type', ['NIN', 'BVN', 'SSN', 'OTHER']).notNullable()
      table.string('id_country', 2).notNullable()
      table.integer('user_id').unsigned().references('users.id').onDelete('SET NULL')
      table.timestamp('created_at', { useTz: true })
      table.timestamp('updated_at', { useTz: true })
    })
  }

  public async down () {
    this.schema.dropTable(this.tableName)
  }
}
