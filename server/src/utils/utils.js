import dotenv from 'dotenv'
dotenv.config()
import axios from 'axios'

const {
  SHOPIFY_STORE,
  SHOPIFY_ADMIN_TOKEN,
  SHOPIFY_API_VERSION = '2025-07',
} = process.env

// Utility: phone “loose” compare (digits only)
export const samePhone = (a, b) => {
  const d = (s) => (s || '').replace(/\D/g, '')
  return d(a) && d(b) && d(a) === d(b)
}

// Utility: normalize order name (#1067 or 1067 → #1067)
export const normalizeOrderName = (input) => {
  const id = String(input).trim()
  return id.startsWith('#') ? id : `#${id}`
}

export const shopifyGraphQL = async (query, variables = {}) => {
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
