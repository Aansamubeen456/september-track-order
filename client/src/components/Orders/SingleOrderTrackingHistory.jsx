import React from 'react'

import OrderStatus from './OrderStatus'
import { STATUS_FLOW } from './Orders'

const SingleOrderTrackingHistory = ({ cleanTracking, currentIndex }) => {
  console.log('cleanTracking in SingleOrderTrackingHistory:', cleanTracking)
  return (
    <div>
      <div className="flex justify-between">
        <h2 className="mb-4 text-sky-500 text-medium">TRACKING HISTORY</h2>
        <p>Updated: 28-07-2025 08:07 PM</p>
      </div>

      <div>
        <h3 className="font-semibold mb-4">Line Items</h3>
      </div>
      <div className="flex gap-4 ">
        {STATUS_FLOW.map((status, index) => {
          return (
            <OrderStatus
              key={index}
              status={status}
              time={cleanTracking.find((item) => item.status === status)?.time}
              isDone={index <= currentIndex}
            />
          )
        })}
        {/* <OrderStatus status="Pending" time="24-07-2025 05:09 PM" />
        <OrderStatus status="Confirmed" time="24-07-2025 12:00 AM" />
        <OrderStatus status="In transit" time="26-07-2025 02:45 PM" />
        <OrderStatus status="Out for delivery" time="26-07-2025 02:45 PM" />
        <OrderStatus status="Out for delivery" time="26-07-2025 02:45 PM" />
        <OrderStatus status="Delivered" time="26-07-2025 02:45 PM" /> */}
      </div>

      <div>
        <h3 className="font-semibold mb-4">Order History</h3>
      </div>
    </div>
  )
}

export default SingleOrderTrackingHistory
