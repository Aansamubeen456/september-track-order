import { StatusCodes } from 'http-status-codes'
import axios from 'axios'

export const trackPostexCourier = async (req, res) => {
  const { trackingNumber } = req.query || {}

  if (!trackingNumber) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ message: 'Provide trackingNumber.' })
  }

  try {
    const url = `https://api.postex.pk/services/integration/api/order/v1/track-order/${trackingNumber}`

    const response = await axios.get(url, {
      headers: {
        token: process.env.POSTEX_API_TOKEN,
      },
    })

    if (response.data.errors) {
      throw new Error(JSON.stringify(response.data.errors))
    }
    return res.json(response.data)
  } catch (err) {
    const msg =
      err.response?.data?.errors || err.message || 'Unexpected server error.'
    console.error('track-leopard error:', msg)
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: 'Error fetching tracking info.' })
  }
}
