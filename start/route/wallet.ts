import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'

const WalletController = () => import('#controllers/http/wallet_controller')

// Wallet
router.group(() => {
	router.get('balance', [WalletController, 'balance'])
	router.post('topup', [WalletController, 'topup'])
	router.post('spend', [WalletController, 'spend'])
	router.get('packages', [WalletController, 'packages'])
	router.post('verify', [WalletController, 'verifyPayment'])
}).prefix('api/wallet')
.use(middleware.auth())
