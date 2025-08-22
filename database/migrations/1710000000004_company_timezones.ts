import { BaseSchema } from '@adonisjs/lucid/schema'


export default class CompanyTimezones extends BaseSchema {
  protected tableName = 'company_timezones'

  public async up () {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.integer('company_id').unsigned().references('companies.id').onDelete('CASCADE')
      table.string('timezone').notNullable()
      table.time('work_start').nullable()
      table.time('work_end').nullable()
      table.enum('employment_type_default', ['fulltime', 'parttime']).notNullable().defaultTo('fulltime')
      table.boolean('is_paid_slot').notNullable().defaultTo(false)
      table.unique(['company_id', 'timezone'])
      table.timestamp('created_at', { useTz: true })
      table.timestamp('updated_at', { useTz: true })
    })
  }

  public async down () {
    this.schema.dropTable(this.tableName)
  }
}
