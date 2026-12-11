import { Router } from 'express'
import { protect, restrict } from '../middleware/auth.js'
import { getDashboard, getUsers, toggleUserStatus } from '../Controller/adminController.js'
import { getAllOrders } from '../Controller/orderController.js'

const router = Router()

// All admin routes require authentication + admin role
router.use(protect, restrict('admin'))

router.get('/dashboard',          getDashboard)
router.get('/users',              getUsers)
router.patch('/users/:id/toggle', toggleUserStatus)
router.get('/orders',             getAllOrders)

export default router
