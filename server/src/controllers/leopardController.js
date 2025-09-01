import { StatusCodes } from 'http-status-codes'
import axios from 'axios'

export const trackLeopardCourier = async (req, res) => {
  const { trackingNumber } = req.query || {}
  if (!trackingNumber) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ message: 'Provide trackingNumber.' })
  }

  try {
    const url = `https://merchantapi.leopardscourier.com/api/trackBookedPacket/format/json/?Content-Type=application/json&track_numbers=${trackingNumber}`

    const response = await axios.post(url, {
      api_key: process.env.LEOPARD_API_KEY,
      api_password: process.env.LEOPARD_API_PASSWORD,
      track_numbers: trackingNumber,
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
