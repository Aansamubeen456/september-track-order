# Shopify Tracking App (Node + React + Tailwind)

This starter mirrors the Ginkgo/Mmall layout:
- Left panel: user details, status counts, preferred courier selector (Leopards, TCS, PostEx)
- Right panel: tabs (Active Orders / Previous Orders), search bar, order cards with timeline
- "Write Review" opens a modal to rate the item and the courier
- Server exposes `/api/track` proxy for Leopards (live), plus review storage and mock orders

## 1) Prerequisites
- Node.js 18+
- A Leopards (LCS) **API Key** and **API Password**
- (Optional) Shopify store if you want to embed this UI on a page

## 2) Run locally
### Backend
```
cd server
cp .env.example .env
# fill LCS_API_KEY and LCS_API_PASSWORD
npm i
npm run dev
```
Server will run on `http://localhost:5000`

### Frontend
```
cd client
npm i
# Create .env with VITE_API_BASE=http://localhost:5000  (default assumed)
npm run dev
```
Open the printed local URL (usually `http://localhost:5173`).

## 3) How tracking works
- Frontend calls `POST /api/track` with `{ courier: 'Leopards', numbers: ['CN012345678901'] }`
- The server sends the POST to:
  - `https://merchantapi.leopardscourier.com/api/trackBookedPacket/format/json/`
  - Body contains: `api_key`, `api_password`, `track_numbers` (comma-separated)
- Response is returned to the client. TCS/PostEx are left as stubs for you to implement with their respective docs.

## 4) Where to plug Shopify
There are two practical options. Start with **Option A** for speed.

### Option A — Embed as a script/iframe on a Shopify Page
1. Deploy the **client** (static files) and **server** (Express) somewhere (Render, Vercel, Fly.io, etc.).
2. In Shopify Admin → **Online Store → Pages**, create a page `Track Order`.
3. In the page content, embed either:
   - an **iframe** pointing to the deployed client
   - or a custom `<div id="track-root"></div>` and include a `<script>` tag that loads your built JS bundle.
4. Make sure CORS on the server allows the storefront domain to call `/api/track`.

### Option B — App Proxy (recommended for production)
1. Create a **custom app** in Shopify Admin → **Apps** → **Create an app**.
2. In **App setup**, configure an **App proxy**:  
   - Subpath prefix: `apps`  
   - Subpath: `track-order`  
   - Proxy URL: `https://YOUR-SERVER-DOMAIN/proxy`
3. Implement a route in your server (e.g., `/proxy`) that serves the React HTML or JSON.
4. (Optional) If you want to read/store **API keys in shop metafields**, give the app the `write/read_metafields` scopes and read them server-side through the Admin API. Never expose secrets to the browser.

## 5) Replace mock orders with Shopify orders
On the server, swap the `/api/orders` mock with Admin API calls:
- Identify the customer (email/phone) from session or a form field on the page.
- Use Admin REST/GraphQL to fetch their orders and statuses.
- Return a simplified structure to the frontend.

## 6) Production notes
- Keep LCS credentials **server-side only**.
- Use HTTPS and set proper CORS.
- Cache tracking responses briefly to reduce API calls.
- Add rate limiting to `/api/track` if exposing it publicly.
- Implement TCS/PostEx the same way as Leopards with their official endpoints.
- For Shopify **App Proxy**, verify HMAC signatures if you enable signed requests.

## 7) Files you’ll likely edit
- `server/src/couriers/leopard.js` — switch base URL to staging when testing
- `server/src/index.js` — replace mock orders, wire extra couriers
- `client/src/components/*` — tweak UI/UX to match your brand

Enjoy! ✨
