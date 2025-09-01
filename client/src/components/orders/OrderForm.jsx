import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import OrderHeading from './OrderHeading'
import { useDispatch, useSelector } from 'react-redux'
import { getOrderDetails } from '../../features/customerOrders/customerOrdersSlice'

const OrderForm = () => {
  const [orderId, setOrderId] = useState('#')
  const [contactType, setContactType] = useState('phone')
  const [contactValue, setContactValue] = useState('')

  const { isLoading, error } = useSelector((state) => state.orders)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!orderId || !contactValue) return

    try {
      const payload =
        contactType === 'phone'
          ? { orderId, phone: contactValue }
          : { orderId, email: contactValue }

      // wait for thunk result
      await dispatch(getOrderDetails(payload)).unwrap()

      // navigate only if success
      navigate('/order-tracking')
    } catch (err) {
      console.error('Thunk error:', err)
      // errorMessage will already be handled by redux state
    }
  }

  return (
    <div className="  min-h-screen  flex flex-col items-center justify-center p-6">
      <OrderHeading />

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-6 w-full max-w-md space-y-4"
      >
        {/* show error message */}
        {error && (
          <div className="mb-4 w-full max-w-md bg-red-100 text-red-700 p-3 rounded shadow text-sm font-medium">
            {error}
          </div>
        )}

        {/* Order ID */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Order ID
          </label>
          <input
            type="text"
            placeholder="#"
            value={orderId}
            onChange={(e) => {
              const value = e.target.value
              setOrderId(value.trim() === '' ? '#' : value)
            }}
            className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:ring-black focus:border-black"
            required
          />
        </div>

        {/* Contact Type */}
        <div className="flex space-x-4">
          <label className="flex items-center space-x-2">
            <input
              type="radio"
              name="contactType"
              value="phone"
              checked={contactType === 'phone'}
              onChange={() => {
                setContactType('phone')
                setContactValue('')
              }}
            />
            <span>Phone Number</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="radio"
              name="contactType"
              value="email"
              checked={contactType === 'email'}
              onChange={() => {
                setContactType('email')
                setContactValue('')
              }}
            />
            <span>Email</span>
          </label>
        </div>

        {/* Contact Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Enter {contactType === 'phone' ? 'Phone Number' : 'Email'}
          </label>
          <input
            type={contactType === 'phone' ? 'tel' : 'email'}
            value={contactValue}
            onChange={(e) => {
              if (contactType === 'phone') {
                const digitsOnly = e.target.value
                  .replace(/\D/g, '')
                  .slice(0, 11)
                setContactValue(digitsOnly)
              } else {
                setContactValue(e.target.value)
              }
            }}
            className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:ring-black focus:border-black"
            pattern={contactType === 'phone' ? '\\d{11}' : undefined}
            title={
              contactType === 'phone'
                ? 'Please enter exactly 11 digits'
                : undefined
            }
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            {contactType === 'phone'
              ? 'Please enter the same contact you provided while placing the order'
              : ''}
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 transition flex items-center justify-center"
          disabled={isLoading}
        >
          {isLoading ? (
            <svg
              className="animate-spin h-6 w-6 text-white"
              viewBox="0 0 100 100"
              xmlns="http://www.w3.org/2000/svg"
              fill="white"
            >
              {[...Array(8)].map((_, i) => {
                const angle = i * 45

                return (
                  <rect
                    key={i}
                    x="47"
                    y="20"
                    width="6"
                    height="20"
                    rx="3"
                    ry="3"
                    transform={`rotate(${angle} 50 50)`}
                  />
                )
              })}
            </svg>
          ) : (
            'Track It'
          )}
        </button>
      </form>
    </div>
  )
}

export default OrderForm
