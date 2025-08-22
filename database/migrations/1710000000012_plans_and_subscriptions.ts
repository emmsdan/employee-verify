import { BaseSchema } from '@adonisjs/lucid/schema'


export default class PlansAndSubscriptions extends BaseSchema {
  public async up () {
    this.schema.createTable('plans', (table) => {
      table.increments('id').primary()
      table.string('code').notNullable().unique()
      table.string('name').notNullable()
      table.integer('monthly_price_cents').notNullable().defaultTo(0)
      table.integer('credits_included').notNullable().defaultTo(0)
      table.jsonb('features').nullable()
      table.boolean('active').notNullable().defaultTo(true)
      table.timestamp('created_at', { useTz: true })
      table.timestamp('updated_at', { useTz: true })
    })
    this.schema.createTable('subscriptions', (table) => {
      table.increments('id').primary()
      table.enum('owner_type', ['company', 'employee']).notNullable()
      table.integer('owner_id').notNullable()
      table.integer('plan_id').unsigned().references('plans.id').onDelete('SET NULL')
      table.enum('status', ['active', 'past_due', 'canceled', 'incomplete']).notNullable().defaultTo('active')
      table.timestamp('current_period_start', { useTz: true }).notNullable()
      table.timestamp('current_period_end', { useTz: true }).notNullable()
      table.boolean('auto_renew').notNullable().defaultTo(true)
      table.boolean('credits_rollover').notNullable().defaultTo(false)
      table.timestamp('created_at', { useTz: true })
      table.timestamp('updated_at', { useTz: true })
      table.index(['owner_type', 'owner_id'])
    })
  }

  public async down () {
    this.schema.dropTable('subscriptions')
    this.schema.dropTable('plans')
  }
}
