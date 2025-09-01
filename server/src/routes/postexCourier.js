import express from 'express'
const router = express.Router()

import { trackPostexCourier } from '../controllers/postexController.js'

router.post('/', trackPostexCourier)

export { router as postexCourierRoutes }
