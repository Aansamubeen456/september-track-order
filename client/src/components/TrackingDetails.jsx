import React from 'react'
import { useLocation } from 'react-router-dom'
import OrderHeading from './OrderHeading'
import LeftPanel from './LeftPanel'
import RightPanel from './RightPanel'

const TrackingDetails = () => {
  const location = useLocation()
  const { orderDetails, contactValue } = location.state || {}
  // console.log(location.state);
  // console.log("Customer Order:", orderDetails);
  // console.log("Contact Value:", contactValue);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <OrderHeading />
      <div className="flex gap-6">
        <LeftPanel orderDetails={orderDetails} contactValue={contactValue} />
        <RightPanel orderDetails={orderDetails} />
      </div>
    </div>
  )
}

export default TrackingDetails
