import axios from 'axios'
import { checkForUnauthorizedResponse } from '../../utils/utils'

export const getOrderDetailsThunk = async (data, thunkAPI) => {
  let url = 'http://localhost:5000/orders/track-order'
  try {
    const resp = await axios.post(url, data)
    console.log(resp.data)
    return resp.data
  } catch (error) {
    return thunkAPI.rejectWithValue(
      checkForUnauthorizedResponse
        ? checkForUnauthorizedResponse(error, thunkAPI)
        : error.response?.data?.message || 'Something went wrong'
    )
  }
}
