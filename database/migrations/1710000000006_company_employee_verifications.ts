import { BaseSchema } from '@adonisjs/lucid/schema'


export default class CompanyEmployeeVerifications extends BaseSchema {
  protected tableName = 'company_employee_verifications'

  public async up () {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.integer('company_employee_id').unsigned().references('company_employees.id').onDelete('CASCADE')
      table.boolean('is_verified').notNullable().defaultTo(false)
      table.integer('verified_by_user_id').unsigned().references('users.id').onDelete('SET NULL')
      table.timestamp('verified_at', { useTz: true }).nullable()
      table.text('notes').nullable()
      table.timestamp('created_at', { useTz: true })
      table.timestamp('updated_at', { useTz: true })
    })
  }

  public async down () {
    this.schema.dropTable(this.tableName)
  }
}
