import { BaseSchema } from '@adonisjs/lucid/schema'


export default class Alerts extends BaseSchema {
  protected tableName = 'alerts'

  public async up () {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.enum('recipient_type', ['company', 'employee']).notNullable()
      table.integer('recipient_id').notNullable()
      table.integer('employee_id').unsigned().references('employees.id').onDelete('SET NULL')
      table.integer('company_id').unsigned().references('companies.id').onDelete('SET NULL')
      table.enum('alert_type', [
        'employee_verified',
        'verification_attempt',
        'duplicate_employment_detected',
        'employment_status_alert'
      ]).notNullable()
      table.boolean('read').notNullable().defaultTo(false)
      table.jsonb('payload').nullable()
      table.timestamp('created_at', { useTz: true })
      table.timestamp('updated_at', { useTz: true })
    })
  }

  public async down () {
    this.schema.dropTable(this.tableName)
  }
}
