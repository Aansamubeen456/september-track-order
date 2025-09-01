import React from 'react'
import productImg from '../../../assets/product-img.png'
import { CiStar } from 'react-icons/ci'

const SingleOrderDetail = () => {
  const stars = Array.from({ length: 5 }, (_, index) => {
    return <CiStar key={index} className="text-yellow-500" />
  })

  return (
    <div>
      <h2 className="mb-4 text-sky-500 text-medium">Order Detail</h2>

      <div>
        <h3 className="font-semibold mb-4">Line Items</h3>

        {/* order details */}

        <div className="flex items-center justify-between">
          <div className="flex gap-4">
            <img
              src={productImg}
              alt="Product"
              className="w-16 h-16 object-cover rounded"
            />

            <div className="flex flex-col justify-between items-center">
              <h4>Samsung Galaxy A06</h4>
              <p>46702056865959 x 1</p>
              {/* <div className="flex gap-2">
                {stars.map((index) => (
                  <CiStar key={index} className="text-yellow-500" />
                ))}
              </div> */}
            </div>
          </div>

          <div>Rs 27999.0</div>
        </div>
        {/* separator */}
        <div className="w-full border-t border-slate-300 mt-4 mb-4"></div>

        {/* order amount */}
        <div className="flex items-center justify-between">
          <h4>Order Amount</h4>
          <h4>Rs. 27999.0</h4>
        </div>
        {/* separator */}
        <div className="w-full border-t border-slate-300 mt-4 mb-4"></div>

        {/* delivery address */}
        <div className="flex flex-col gap-y-6  justify-between">
          <h4>Delivery Address</h4>
          <h4>3rd Floor, Plot 12-E, MGC Complex, G-8 Markaz</h4>
        </div>
      </div>
    </div>
  )
}

export default SingleOrderDetail
