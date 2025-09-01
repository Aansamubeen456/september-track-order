import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
// import TrackingDetails from './components/TrackingDetails'
import OrderForm from './components/orders/OrderForm'
import OrderTracking from './components/trackingOrder/OrderTracking'

const App = () => {
  return (
    <main className="w-full mx-auto min-h-screen bg-white">
      <Router>
        <Routes>
          <Route path="/" element={<OrderForm />} />
          <Route path="/order-tracking" element={<OrderTracking />} />
        </Routes>
      </Router>
    </main>
  )
}

export default App
