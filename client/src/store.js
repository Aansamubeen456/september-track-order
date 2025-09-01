import { configureStore } from '@reduxjs/toolkit'
import ordersSlice from './features/customerOrders/customerOrdersSlice'
import leopardSlice from './features/leopardCourier/leopardCourierSlice'

export const store = configureStore({
  reducer: {
    orders: ordersSlice,
    leopard: leopardSlice,
  },
})
