import { BaseSchema } from '@adonisjs/lucid/schema'


export default class ApiKeys extends BaseSchema {
  protected tableName = 'api_keys'

  public async up () {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.integer('company_id').unsigned().references('companies.id').onDelete('CASCADE')
      table.string('key').notNullable().unique()
      table.string('scope').notNullable().defaultTo('read:verify,write:verify')
      table.boolean('active').notNullable().defaultTo(true)
      table.timestamp('last_used_at', { useTz: true }).nullable()
      table.timestamp('created_at', { useTz: true })
      table.timestamp('updated_at', { useTz: true })
    })
  }

  public async down () {
    this.schema.dropTable(this.tableName)
  }
}
