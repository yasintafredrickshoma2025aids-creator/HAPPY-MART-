import { Router } from 'express'
import { protect, restrict } from '../middleware/auth.js'
import {
  createOrder, getMyOrders, getOrderById,
  getSellerOrders, updateOrderStatus,
} from '../Controller/orderController.js'

const router = Router()

router.post('/',              protect, restrict('customer'), createOrder)
router.get('/my',             protect, restrict('customer'), getMyOrders)
router.get('/seller',         protect, restrict('seller'),   getSellerOrders)
router.get('/:id',            protect, getOrderById)
router.patch('/:id/status',   protect, updateOrderStatus)

export default router
