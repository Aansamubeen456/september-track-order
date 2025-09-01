import React from 'react'
import OrderLeftPanel from './OrderLeftPanel'
import OrderRightPanel from './OrderRightPanel'
import OrderHeading from '../orders/OrderHeading'

const OrderTracking = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <OrderHeading />
      <div className="flex gap-6">
        <OrderLeftPanel />
        <OrderRightPanel />
      </div>
    </div>
  )
}

export default OrderTracking
