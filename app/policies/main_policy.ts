import { Bouncer } from '@adonisjs/bouncer'
import User from '#models/user'
import Company from '#models/company'
import CompanyEmployee from '#models/company_employee'

export const { actions } = Bouncer
  // Admin can do anything
  .define('admin', (user: User) => user.role === 'admin')

  // Can manage a company only if user belongs to it
  .define('manageCompany', (user: User, company: Company) => {
    return user.role === 'admin' || user.companyId === company.id
  })

  // Company user can manage a specific employment if it’s their company
  .define('manageEmployment', async (user: User, employment: CompanyEmployee) => {
    return user.role === 'admin' || user.companyId === employment.companyId
  })
