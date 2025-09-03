/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/


import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'
import "./route/auth.js"
import "./route/wallet.js"
import "./route/employee.js"

const PageController = () => import('#controllers/http/page_controller')

router.group(() => {
	router.on('/').renderInertia('page')
})


router.get('/dashboard', [PageController, 'loadDashboardPage'])
router.get('/dashboard/employees', [PageController, 'loadEmployeesPage'])
router.get('/dashboard/wallet', [PageController, 'loadDashboardWalletPage'])
router.get('/dashboard/:id', [PageController, 'loadDashboardPageDynamically'])
.use(middleware.auth())

// Catch-all GET route for Inertia pages
router.get('*', [PageController, 'loadPageDynamically'])
