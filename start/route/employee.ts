import { middleware } from "#start/kernel"
import router from "@adonisjs/core/services/router"
const EmployeeController = () => import('#controllers/http/employee_controller')
const VerificationController = () => import('#controllers/http/verification_controller')

// Employee
router.group(() => {
	router.post('onboard', [EmployeeController, 'onboard'])
	router.put('detection-limit', [EmployeeController, 'setDetectionLimit'])
	router.get('employments', [EmployeeController, 'getEmployments'])
	router.post('bulk', [EmployeeController, 'bulkAdd'])
	router.post('verify', [VerificationController, 'verifyBulk']).middleware([middleware.minCredit({ 
		credit: 2,
		objectKey: 'employee',
		bySize: true
	})])
}).prefix('api/employee').use(middleware.auth())
