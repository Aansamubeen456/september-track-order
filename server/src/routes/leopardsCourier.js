import express from 'express'
const router = express.Router()

import { trackLeopardCourier } from '../controllers/leopardController.js'

router.post('/', trackLeopardCourier)

export { router as leopardsCourierRoutes }
