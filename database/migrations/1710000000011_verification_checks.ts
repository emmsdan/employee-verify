import { BaseSchema } from '@adonisjs/lucid/schema'


export default class VerificationChecks extends BaseSchema {
  protected tableName = 'verification_checks'

  public async up () {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.integer('company_id').unsigned().references('companies.id').onDelete('CASCADE')
      table.integer('requested_by_user_id').unsigned().references('users.id').onDelete('SET NULL')
      table.string('national_id_hash').notNullable()
      table.enum('id_type', ['NIN', 'BVN', 'SSN', 'OTHER']).notNullable()
      table.string('id_country', 2).notNullable()
      table.enum('result', ['found_active', 'found_inactive', 'not_found', 'error']).notNullable()
      table.integer('matched_employee_id').unsigned().references('employees.id').onDelete('SET NULL')
      table.integer('matched_company_id').unsigned().references('companies.id').onDelete('SET NULL')
      table.integer('credits_consumed').notNullable().defaultTo(1)
      table.timestamp('created_at', { useTz: true })
    })
    this.schema.alterTable(this.tableName, (table) => {
      table.index(['national_id_hash', 'id_type', 'id_country'], 'idx_lookup_triplet')
    })
  }

  public async down () {
    this.schema.dropTable(this.tableName)
  }
}
