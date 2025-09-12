import { middleware } from "#start/kernel"
import router from "@adonisjs/core/services/router"

const AuthController = () => import('#controllers/http/auth_controller')

// Auth
router.group(() => {
	router.post('register', [AuthController, 'register'])
	router.post('login', [AuthController, 'login'])
	router.post('forgot-password', [AuthController, 'forgotPassword'])
	router.post('reset-password', [AuthController, 'resetPassword'])
	router.post('verify-token', [AuthController, 'verifyOtp'])
	router.post('resend-token', [AuthController, 'resendOtp'])
	router.get('me', [AuthController, 'me']).use(middleware.auth())
}).prefix('api/auth')
