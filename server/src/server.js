import express from 'express'
import dotenv from 'dotenv'
dotenv.config()
import cors from 'cors'

const app = express()
app.use(express.json())

const allowedOrigins = [
  'http://localhost:5173',
  'https://mkart-pk.myshopify.com',
]

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true)
      } else {
        callback(new Error('Not allowed by CORS'))
      }
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
    credentials: true,
  })
)

// routers
import { shopifyOrdersRoutes } from './routes/shopifyOrders.js'
import { leopardsCourierRoutes } from './routes/leopardsCourier.js'
import { postexCourierRoutes } from './routes/postexCourier.js'

// routes
app.use('/orders', shopifyOrdersRoutes)
app.use('/leopards-courier', leopardsCourierRoutes)
app.use('/postex-courier', postexCourierRoutes)

const port = process.env.PORT || 5000

const start = () => {
  try {
    app.listen(port, () =>
      console.log(`Server is listening on port ${port}...`)
    )
  } catch (error) {
    console.log(error)
  }
}

start()
