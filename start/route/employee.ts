import { middleware } from "#start/kernel"
import router from "@adonisjs/core/services/router"
const EmployeeController = () => import('#controllers/http/employee_controller')

// Employee
router.group(() => {
	router.post('onboard', [EmployeeController, 'onboard'])
	router.put('detection-limit', [EmployeeController, 'setDetectionLimit'])
	router.get('employments', [EmployeeController, 'getEmployments'])
	router.post('bulk', [EmployeeController, 'bulkAdd'])
}).prefix('api/employee').use(middleware.auth())
