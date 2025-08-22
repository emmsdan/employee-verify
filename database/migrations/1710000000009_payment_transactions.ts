import { BaseSchema } from '@adonisjs/lucid/schema'


export default class PaymentTransactions extends BaseSchema {
  protected tableName = 'payment_transactions'

  public async up () {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.enum('payer_type', ['company', 'employee']).notNullable()
      table.integer('payer_id').notNullable()
      table.integer('amount_cents').notNullable()
      table.string('currency', 3).notNullable().defaultTo('USD')
      table.string('provider').nullable()
      table.string('provider_ref').nullable()
      table.enum('status', ['pending', 'succeeded', 'failed']).notNullable().defaultTo('pending')
      table.string('purpose').notNullable()
      table.jsonb('metadata').nullable()
      table.timestamp('created_at', { useTz: true })
      table.timestamp('updated_at', { useTz: true })
    })
  }

  public async down () {
    this.schema.dropTable(this.tableName)
  }
}
