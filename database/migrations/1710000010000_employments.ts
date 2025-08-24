
import { BaseSchema } from '@adonisjs/lucid/schema'

export default class Employment extends BaseSchema {
  protected tableName = 'employments'

  public async up () {
  this.schema.createTable(this.tableName, (table: any) => {
      table.increments('id').primary()
      table.integer('company_id').unsigned().notNullable().references('id').inTable('companies').onDelete('CASCADE')
      table.integer('employee_id').unsigned().notNullable().references('id').inTable('employees').onDelete('CASCADE')
      table.enu('status', ['active', 'terminated', 'pending']).notNullable().defaultTo('pending')
      table.date('start_date').notNullable()
      table.date('end_date').nullable()
      table.enu('job_type', ['fulltime', 'parttime']).notNullable()
      table.integer('company_timezone_id').unsigned().nullable().references('id').inTable('company_timezones').onDelete('SET NULL')
      table.boolean('is_verified').notNullable().defaultTo(false)
      table.jsonb('meta').nullable()
      table.dateTime('verified_at').nullable()
      table.timestamp('created_at', { useTz: true }).notNullable().defaultTo(this.now())
      table.timestamp('updated_at', { useTz: true }).notNullable().defaultTo(this.now())
      table.unique(['company_id', 'employee_id'])
    })
  }

  public async down () {
  this.schema.dropTable(this.tableName)
  }
}
