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
const PageController = () => import('#controllers/http/page_controller')

router.group(() => {
	router.on('/').renderInertia('page')
})

// Employee
router.group(() => {
	router.post('onboard', '#controllers/http/employee_controller.onboard')
	router.put('detection-limit', '#controllers/http/employee_controller.setDetectionLimit')
	router.get('employments', '#controllers/http/employee_controller.getEmployments')
}).prefix('employee').use(middleware.auth())

// Company
router.group(() => {
	router.post('create', '#controllers/http/company_controller.create')
	router.put('timezones', '#controllers/http/company_controller.updateTimezones')
	router.post('verify-employee', '#controllers/http/company_controller.verifyEmployee')
}).prefix('company').use(middleware.auth())

// Verification
router.group(() => {
	router.post('request', '#controllers/http/verification_controller.requestVerification')
	router.get(':id/status', '#controllers/http/verification_controller.checkStatus')
}).prefix('verification').use(middleware.auth())

// Wallet
router.group(() => {
	router.get('balance', '#controllers/http/wallet_controller.balance')
	router.post('topup', '#controllers/http/wallet_controller.topup')
	router.post('spend', '#controllers/http/wallet_controller.spend')
}).prefix('wallet').use(middleware.auth())

// Alerts
router.group(() => {
	router.get('/', '#controllers/http/alert_controller.list')
	router.put(':id/read', '#controllers/http/alert_controller.markRead')
}).prefix('alerts').use(middleware.auth())


// Catch-all GET route for Inertia pages
router.get('/dashboard', [PageController, 'loadDashboardPage']).use(middleware.auth())
router.get('/dashboard/:id', [PageController, 'loadDashboardPageDynamically'])
.use(middleware.auth())

router.get('*', [PageController, 'loadPageDynamically'])
