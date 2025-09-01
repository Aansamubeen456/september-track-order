import express from 'express'
import axios from 'axios'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const {
  SHOPIFY_STORE,
  SHOPIFY_ADMIN_TOKEN,
  SHOPIFY_API_VERSION = '2025-07',
  ALLOWED_ORIGIN,
  PORT = 5000,
} = process.env

const app = express()
app.use(express.json())
// app.use(
//   cors({
//     origin: [ALLOWED_ORIGIN, "http://localhost:5173"], // storefront domain
//     methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//     allowedHeaders: ["Content-Type", "Authorization", "Accept"],
//     credentials: true,
//   })
// );

const allowedOrigins = [
  'http://localhost:5173',
  'https://mkart-pk.myshopify.com',
]

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true)
      } else {
        callback(new Error('Not allowed by CORS'))
      }
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
    credentials: true,
  })
)

const shopifyGraphQL = async (query, variables = {}) => {
  const url = `https://${SHOPIFY_STORE}/admin/api/${SHOPIFY_API_VERSION}/graphql.json`
  // console.log(url);
  const res = await axios.post(
    url,
    { query, variables },
    {
      headers: {
        'X-Shopify-Access-Token': SHOPIFY_ADMIN_TOKEN,
        'Content-Type': 'application/json',
      },
    }
  )
  if (res.data.errors) {
    throw new Error(JSON.stringify(res.data.errors))
  }
  return res.data.data
}

// Utility: normalize order name (#1067 or 1067 → #1067)
const normalizeOrderName = (input) => {
  const id = String(input).trim()
  return id.startsWith('#') ? id : `#${id}`
}

// Utility: phone “loose” compare (digits only)
const samePhone = (a, b) => {
  const d = (s) => (s || '').replace(/\D/g, '')
  return d(a) && d(b) && d(a) === d(b)
}

app.post('/api/track-order', async (req, res) => {
  try {
    const { orderId, email, phone } = req.body || {}
    // console.log(req.body);
    if (!orderId || (!email && !phone)) {
      return res
        .status(400)
        .json({ message: 'Provide orderId and either email or phone.' })
    }

    const name = normalizeOrderName(orderId)

    const query = `
        query ($q: String!) {
       orders(first: 1, query: $q) {
       edges {
         node {
           id
           name
           email
           phone
           createdAt
           currentTotalPriceSet { shopMoney { amount currencyCode } }
           shippingAddress {
             name address1 address2 city province country zip phone
           }
           lineItems(first: 50) {
             edges {
               node {
                 name
                 quantity
                 originalTotalSet { shopMoney { amount currencyCode } }
                 variant {
                    id
                  	sku
                image {
                  url # variant image
                }
                product {
                  featuredMedia {
                    ... on MediaImage {
                      image {
                        url # ✅ main product image
                      }
                    }
    }
  }
                 }
               }
             }
           }
           fulfillments(first: 10) {
             createdAt
             status
             trackingInfo { number url company }
           }
         }
       }
     }
   }
`

    // Search by name only; verify email/phone yourself for security
    const q = `status:any AND name:${name}`
    const data = await shopifyGraphQL(query, { q })
    console.log(data)

    const order = data?.orders?.edges?.[0]?.node
    if (!order) return res.status(404).json({ message: 'Order not found.' })

    // Verify identity
    const emailMatches =
      email &&
      order.email &&
      order.email.toLowerCase().trim() === email.toLowerCase().trim()
    const phoneMatches =
      (phone && samePhone(phone, order.phone)) ||
      (phone && samePhone(phone, order.shippingAddress?.phone))

    if (!emailMatches && !phoneMatches) {
      return res.status(403).json({ message: 'Email/phone does not match.' })
    }

    // Shape a clean response
    const items =
      order.lineItems.edges.map(({ node }) => ({
        name: node.name,
        sku: node.variant?.sku || null, // ✅ include SKU
        qty: node.quantity,
        lineTotal: node.originalTotalSet?.shopMoney,
        image:
          node.variant?.image?.url ||
          node.variant?.product?.featuredMedia?.image?.url ||
          null,
      })) || []

    const tracking =
      order.fulfillments.map((f) => ({
        createdAt: f.createdAt,
        status: f.status,
        tracking:
          f.trackingInfo?.map((t) => ({
            number: t.number,
            url: t.url,
            company: t.company,
          })) || [],
      })) || []

    res.json({
      orderNumber: order.name,
      createdAt: order.createdAt,
      financialStatus: order.financialStatus || null,
      fulfillmentStatus: order.fulfillments?.[0]?.status || null,
      total: order.currentTotalPriceSet?.shopMoney || null,
      shippingAddress: order.shippingAddress || null,
      items,
      tracking,
    })
  } catch (err) {
    const msg =
      err.response?.data?.errors || err.message || 'Unexpected server error.'
    console.error('track-order error:', msg)
    res.status(500).json({ message: 'Error fetching order.' })
  }
})

// track leopard courier package
app.get('/api/track-leopard', async (req, res) => {
  const { trackingNumber } = req.query || {}
  if (!trackingNumber) {
    return res.status(400).json({ message: 'Provide trackingNumber.' })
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
    res.status(500).json({ message: 'Error fetching tracking info.' })
  }
})

app.post('/api/track-postex', async (req, res) => {
  const { trackingNumber } = req.body || {}

  if (!trackingNumber) {
    return res.status(400).json({ message: 'Provide trackingNumber.' })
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
    res.status(500).json({ message: 'Error fetching tracking info.' })
  }
})

app.listen(PORT, () =>
  console.log(`Order tracker API listening on http://localhost:${PORT}`)
)
