import { Router } from 'express'
import { upload } from '../Config/cloudinary.js'
import { protect, restrict } from '../middleware/auth.js'
import {
  createProduct, getProducts, getProductById,
  getMyProducts, updateProduct, deleteProduct,
} from '../Controller/productController.js'

const router = Router()

router.get('/',          getProducts)
router.get('/my',        protect, restrict('seller'), getMyProducts)
router.get('/:id',       getProductById)
router.post('/',         protect, restrict('seller'), upload.array('images', 5), createProduct)
router.put('/:id',       protect, restrict('seller'), upload.array('images', 5), updateProduct)
router.delete('/:id',    protect, restrict('seller'), deleteProduct)

export default router
