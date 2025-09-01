import OrderForm from './components/OrderForm'
import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import TrackingDetails from './components/TrackingDetails'

const App = () => {
  return (
    <main className="w-full mx-auto min-h-screen bg-white">
      <Router>
        <Routes>
          <Route path="/" element={<OrderForm />} />
          <Route path="/order-details" element={<TrackingDetails />} />
        </Routes>
      </Router>
    </main>
  )
}

export default App
