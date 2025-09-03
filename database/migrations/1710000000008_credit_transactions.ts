import { BaseSchema } from '@adonisjs/lucid/schema'


export default class CreditTransactions extends BaseSchema {
  protected tableName = 'credit_transactions'

  public async up () {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.integer('wallet_id').unsigned().references('credit_wallets.id').onDelete('CASCADE')
      table.enum('type', ['purchase', 'usage', 'adjustment', 'bonus']).notNullable()
      table.integer('amount').notNullable()
      table.integer('credit').notNullable()
      table.string('reference').nullable()
      table.jsonb('metadata').nullable()
      table.timestamp('created_at', { useTz: true })
    })
  }

  public async down () {
    this.schema.dropTable(this.tableName)
  }
}
