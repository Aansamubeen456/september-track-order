import React from 'react'
import orderNotFound from '../../assets/order not found.png'

const ActiveOrders = () => {
  return (
    <div className="flex flex-col items-center justify-center">
      <img
        src={orderNotFound}
        alt="order not found"
        className="bg-transparent w-[150px] "
      />
      <h4 className="text-lg">No Orders found</h4>
      {/* Replace with actual order list */}
    </div>
  )
}

export default ActiveOrders
