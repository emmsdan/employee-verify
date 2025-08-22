import { BaseSchema } from '@adonisjs/lucid/schema'


export default class ExternalVerifications extends BaseSchema {
  protected tableName = 'external_verifications'

  public async up () {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.integer('employee_id').unsigned().references('employees.id').onDelete('CASCADE')
      table.string('provider').notNullable()
      table.enum('status', ['pending', 'matched', 'mismatch', 'failed']).notNullable().defaultTo('pending')
      table.jsonb('request_payload').nullable()
      table.jsonb('response_payload').nullable()
      table.timestamp('requested_at', { useTz: true }).notNullable().defaultTo(this.now())
      table.timestamp('responded_at', { useTz: true }).nullable()
      table.timestamp('created_at', { useTz: true })
      table.timestamp('updated_at', { useTz: true })
    })
  }

  public async down () {
    this.schema.dropTable(this.tableName)
  }
}
