import React, { useEffect, useState } from 'react'
import OrdersList from './OrdersList'
import axios from 'axios'

export const STATUS_FLOW = [
  'Pending',
  'Confirmed',
  'In transit',
  'Out for delivery',
  'Delivered',
]

const STATUS_MAP = {
  'shipment picked': 'Pending',
  dispatched: 'Confirmed',
  arrived: 'In transit',
  assigned: 'Out for delivery',
  delivered: 'Delivered',
}
const mapOrderStatus = (status) => {
  const value = status.toLowerCase()
  for (const key in STATUS_MAP) {
    if (value.includes(key)) {
      return STATUS_MAP[key]
    }
  }
  return null
}

const Orders = () => {
  const [trackingInfo, setTrackingInfo] = useState(null)
  const [cleanTracking, setCleanTracking] = useState([])
  const trackingNumber = 'LE7500850132'

  const url = `http://localhost:5000/api/track-leopard?trackingNumber=${trackingNumber}`

  const fetchTrackingInfo = async () => {
    try {
      const response = await axios.get(url)
      const data = response.data
      setTrackingInfo(data)
      console.log('Tracking info:', data)
    } catch (error) {
      console.error('Error fetching tracking info:', error)
    }
  }
  useEffect(() => {
    fetchTrackingInfo()
  }, [])

  useEffect(() => {
    if (!trackingInfo) return

    const trackingData =
      trackingInfo?.packet_list?.[0]['Tracking Detail'] || null
    const uniqueStatuses = []

    if (trackingData) {
      // iterate over array and check the status, check from func
      trackingData.forEach((item) => {
        const mapped = mapOrderStatus(item.Status)
        if (mapped && !uniqueStatuses.some((us) => us.status === mapped)) {
          uniqueStatuses.push({ status: mapped, time: item.Activity_datetime })
        }
      })
    }
    setCleanTracking(uniqueStatuses)
  }, [cleanTracking])

  // current status
  const currentStatus = trackingInfo?.packet_list?.[0].booked_packet_status
  const currentIndex = STATUS_FLOW.findIndex(
    (status) => status === currentStatus
  )

  return (
    <div>
      <OrdersList
        cleanTracking={cleanTracking}
        key="hello"
        currentIndex={currentIndex}
      />
    </div>
  )
}

export default Orders
