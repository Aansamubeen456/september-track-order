import express from 'express'
const router = express.Router()

import { trackOrder } from '../controllers/shopifyOrdersController.js'

router.post('/track-order', trackOrder)

export { router as shopifyOrdersRoutes }
