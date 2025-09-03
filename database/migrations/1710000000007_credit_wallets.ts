import { BaseSchema } from '@adonisjs/lucid/schema'


export default class CreditWallets extends BaseSchema {
  protected tableName = 'credit_wallets'

  public async up () {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.enum('owner_type', ['company', 'employee']).notNullable()
      table.integer('owner_id').notNullable()
      table.integer('balance').notNullable().defaultTo(0)
      table.integer('total_credits').notNullable().defaultTo(0)
      table.unique(['owner_type', 'owner_id'])
      table.timestamp('created_at', { useTz: true })
      table.timestamp('updated_at', { useTz: true })
    })
  }

  public async down () {
    this.schema.dropTable(this.tableName)
  }
}
