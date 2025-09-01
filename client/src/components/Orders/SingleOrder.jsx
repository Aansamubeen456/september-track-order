import React from 'react'
import SingleOrderDetail from './SingleOrderDetail'
import SingleOrderTrackingHistory from './SingleOrderTrackingHistory'

const SingleOrder = ({ cleanTracking, currentIndex }) => {
  return (
    <div>
      <SingleOrderDetail />
      <SingleOrderTrackingHistory
        cleanTracking={cleanTracking}
        key="order"
        currentIndex={currentIndex}
      />
    </div>
  )
}

export default SingleOrder
