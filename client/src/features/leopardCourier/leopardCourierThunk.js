import axios from 'axios'
import { checkForUnauthorizedResponse } from '../../utils/utils'

export const getLeopardOrderTrackingHistory = async (
  trackingNumber,
  thunkAPI
) => {
  const url = `http://localhost:5000/leopards-courier?trackingNumber=${trackingNumber}`

  try {
    const resp = await axios.post(url)
    return resp.data
  } catch (error) {
    return thunkAPI.rejectWithValue(
      checkForUnauthorizedResponse
        ? checkForUnauthorizedResponse(error, thunkAPI)
        : error.response?.data?.message || 'Something went wrong'
    )
  }
}
