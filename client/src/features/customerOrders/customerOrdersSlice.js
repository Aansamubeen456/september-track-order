import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { getOrderDetailsThunk } from './customerOrdersThunk'

const initialState = {
  customerOrder: null,
  isLoading: false,
  error: null,
  normalizeOrder: null,
  contactType: null,
  contactValue: null,
}
export const getOrderDetails = createAsyncThunk(
  'orders/getOrderDetails',
  getOrderDetailsThunk
)
const ordersSlice = createSlice({
  name: 'orders',
  initialState,

  reducers: {
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getOrderDetails.pending, (state) => {
        state.isLoading = true
        state.errorMessage = null
      })
      .addCase(getOrderDetails.fulfilled, (state, action) => {
        state.isLoading = false
        state.customerOrder = action.payload

        const {
          orderNumber,
          createdAt,
          fulfillmentStatus,
          total: { amount: totalAmount },
          shippingAddress: { address1, name, phone },
          items: [
            {
              name: itemName,
              sku,
              lineTotal: { amount: lineAmount },
              image,
            },
          ],
          tracking: [
            {
              tracking: [{ number: trackingNumber, company: trackingCompany }],
            },
          ],
        } = action.payload

        state.normalizeOrder = {
          orderNumber,
          createdAt,
          fulfillmentStatus,
          totalAmount,
          shippingAddress: { address1, name, phone },
          item: { itemName, sku, lineAmount, image },
          tracking: { trackingNumber, trackingCompany },
        }

        const { email } = action.meta.arg
        if (email) {
          state.contactType = 'email'
          state.contactValue = email
        }
      })
      .addCase(getOrderDetails.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload || 'Failed to fetch order details'
      })
  },
})

// console.log(ordersSlice)

export const { clearError } = ordersSlice.actions

export default ordersSlice.reducer
