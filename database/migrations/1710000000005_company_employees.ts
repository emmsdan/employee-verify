import { BaseSchema } from '@adonisjs/lucid/schema'


export default class CompanyEmployees extends BaseSchema {
  protected tableName = 'company_employees'

  public async up () {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.integer('company_id').unsigned().references('companies.id').onDelete('CASCADE')
      table.integer('employee_id').unsigned().references('employees.id').onDelete('CASCADE')
      table.enum('status', ['active', 'terminated']).notNullable().defaultTo('active')
      table.date('start_date').notNullable()
      table.date('end_date').nullable()
      table.enum('job_type', ['fulltime', 'parttime']).notNullable().defaultTo('fulltime')
      table.integer('company_timezone_id').unsigned().references('company_timezones.id').onDelete('SET NULL')
      table.boolean('is_verified').notNullable().defaultTo(false)
      table.timestamp('verified_at', { useTz: true }).nullable()
      table.unique(['company_id', 'employee_id', 'status'], { indexName: 'uniq_active_relation' })
      table.timestamp('created_at', { useTz: true })
      table.timestamp('updated_at', { useTz: true })
    })
  }

  public async down () {
    this.schema.dropTable(this.tableName)
  }
}
