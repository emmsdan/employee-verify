import { BaseSchema } from '@adonisjs/lucid/schema'


export default class Companies extends BaseSchema {
  protected tableName = 'companies'

  public async up () {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.string('name').notNullable()
      table.string('email').notNullable().unique()
      table.string('primary_employment_type',).notNullable().defaultTo('fulltime')

      table.string('industry').nullable()
      table.integer('free_timezone_slots').notNullable().defaultTo(2)
      table.timestamp('created_at', { useTz: true })
      table.timestamp('updated_at', { useTz: true })
    })
  }

  public async down () {
    this.schema.dropTable(this.tableName)
  }
}
