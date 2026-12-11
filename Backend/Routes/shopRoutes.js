import { Router } from 'express'
import { upload } from '../Config/cloudinary.js'
import { protect, restrict } from '../middleware/auth.js'
import {
  createShop, getAllShops, getMyShop, getShopBySlug, updateShop,
} from '../Controller/shopController.js'

const router = Router()

const shopUpload = upload.fields([
  { name: 'logo',  maxCount: 1 },
  { name: 'cover', maxCount: 1 },
])

router.get('/',        getAllShops)
router.get('/my',      protect, restrict('seller'), getMyShop)
router.get('/:slug',   getShopBySlug)
router.post('/',       protect, restrict('seller'), shopUpload, createShop)
router.put('/:id',     protect, restrict('seller'), shopUpload, updateShop)

export default router
