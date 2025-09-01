import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { getLeopardOrderTrackingHistory } from './leopardCourierThunk'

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

const initialState = {
  isLoading: false,
  error: null,
  trackingHistory: null,
  cleanTracking: null,
}

export const orderTrackingHistory = createAsyncThunk(
  'leopardCourier/orderTrackingHistory',
  getLeopardOrderTrackingHistory
)

const leopardCourierSlice = createSlice({
  name: 'leopardCourier',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(orderTrackingHistory.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(orderTrackingHistory.fulfilled, (state, action) => {
        state.isLoading = false
        state.trackingInfo = action.payload

        const trackingData =
          action.payload?.packet_list?.[0]['Tracking Detail'] || []
        const uniqueStatuses = []

        if (trackingData) {
          // iterate over array and check the status, check from func
          trackingData.forEach((item) => {
            const mapped = mapOrderStatus(item.Status)
            if (mapped && !uniqueStatuses.some((us) => us.status === mapped)) {
              uniqueStatuses.push({
                status: mapped,
                time: item.Activity_datetime,
              })
            }
          })
        }

        state.cleanTracking = uniqueStatuses
      })
      .addCase(orderTrackingHistory.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
  },
})

export default leopardCourierSlice.reducer
