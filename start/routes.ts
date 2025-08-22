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
import AuthMiddleware from '#middleware/auth_middleware'
import IsAdminMiddleware from '#middleware/is_admin_middleware'

router.group(() => {
	router.on('/').renderInertia('page')
	// router.on('/dashboard').renderInertia('dashboard/page')

	// router.group(() => {
	// 	router.on('/register').renderInertia('auth/register/page')
	// 	router.on('/login').renderInertia('auth/login/page')
	// }).prefix('auth')
})

// Auth
router.group(() => {

	router.post('register', '#controllers/auth_controller.register')
	router.post('login', '#controllers/auth_controller.login')
	router.get('me', '#controllers/auth_controller.me').use(middleware.auth())
}).prefix('auth')

// Employee
router.group(() => {
	router.post('onboard', '#controllers/employee_controller.onboard')
	router.put('detection-limit', '#controllers/employee_controller.setDetectionLimit')
	router.get('employments', '#controllers/employee_controller.getEmployments')
}).prefix('employee').use(middleware.auth())

// Company
router.group(() => {
	router.post('create', '#controllers/company_controller.create')
	router.put('timezones', '#controllers/company_controller.updateTimezones')
	router.post('verify-employee', '#controllers/company_controller.verifyEmployee')
}).prefix('company').use(middleware.auth())

// Verification
router.group(() => {
	router.post('request', '#controllers/verification_controller.requestVerification')
	router.get(':id/status', '#controllers/verification_controller.checkStatus')
}).prefix('verification').use(middleware.auth())

// Wallet
router.group(() => {
	router.get('balance', '#controllers/wallet_controller.balance')
	router.post('topup', '#controllers/wallet_controller.topup')
	router.post('spend', '#controllers/wallet_controller.spend')
}).prefix('wallet').use(middleware.auth())

// Alerts
router.group(() => {
	router.get('/', '#controllers/alert_controller.list')
	router.put(':id/read', '#controllers/alert_controller.markRead')
}).prefix('alerts').use(middleware.auth())


// Catch-all GET route for Inertia pages
router.get('*', async ({ request, inertia }) => {
	try {
		// Remove leading slash and trailing slash if present
	let path = request.url().replace(/^\//, '').replace(/\/$/, '')
	if (!path) path = 'page' // fallback for root
	return await inertia.render(`${path}/page`)
	} catch(e){
	return await inertia.render(`errors/not_found`)
	}
})

