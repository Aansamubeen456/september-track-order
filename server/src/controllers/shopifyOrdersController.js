import { StatusCodes } from 'http-status-codes'
import {
  shopifyGraphQL,
  samePhone,
  normalizeOrderName,
} from '../utils/utils.js'

export const trackOrder = async (req, res) => {
  try {
    const { orderId, email, phone } = req.body || {}
    // console.log(req.body);
    if (!orderId || (!email && !phone)) {
      return res
        .status(StatusCodes.BAD_REQUEST)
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
    if (!order)
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ message: 'Order not found.' })

    // Verify identity
    const emailMatches =
      email &&
      order.email &&
      order.email.toLowerCase().trim() === email.toLowerCase().trim()
    const phoneMatches =
      (phone && samePhone(phone, order.phone)) ||
      (phone && samePhone(phone, order.shippingAddress?.phone))

    if (!emailMatches && !phoneMatches) {
      return res
        .status(StatusCodes.FORBIDDEN)
        .json({ message: 'Email/phone does not match.' })
    }

    // Shape a clean response
    const items =
      order.lineItems.edges.map(({ node }) => ({
        name: node.name,
        sku: node.variant?.sku || null,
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
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: 'Error fetching order.' })
  }
}
