import React, { useState } from 'react'
import leoparedCourierImg from '../../assets/Leopards.png'
import { FaAngleDown } from 'react-icons/fa'
import { FaAngleUp } from 'react-icons/fa'
import Orders from './Orders/Orders'

const PreviousOrders = () => {
  const [toggleOrderDetails, setToggleOrderDetails] = useState(false)

  return (
    <section>
      <div
        role="button"
        tabIndex={0}
        onClick={() => setToggleOrderDetails(!toggleOrderDetails)}
        onKeyDown={(e) =>
          e.key === 'Enter' && setToggleOrderDetails(!toggleOrderDetails)
        }
        className="bg-white flex justify-between p-4 shadow-sm rounded-lg mb-6 space-x-4 cursor-pointer"
      >
        <div className="flex items-center gap-20 justify-between">
          {/* part 1 */}
          <div className="flex items-center gap-6">
            <div>
              <h4 className="courier-headings">Order Number</h4>
              <p className="courier-text">123456789104</p>
            </div>

            <div>
              <h4 className="courier-headings">Tracking ID</h4>
              <p className="courier-text">TRK123456789</p>
            </div>

            <div>
              <h4 className="courier-headings">Creation Date</h4>
              <p className="courier-text">2023-03-15</p>
            </div>

            <div>
              <img className="w-12" src={leoparedCourierImg} alt="Logo" />
            </div>

            <div>
              <h4 className="courier-headings"> Courier Rating</h4>
              <p className="courier-text">⭐⭐⭐⭐☆</p>
            </div>

            <div>
              <button
                type="button"
                className="bg-green-500 text-white px-4 py-2 rounded font-weight-bold"
              >
                Delivered
              </button>
            </div>
          </div>

          {/* toggle btn */}
          <div>
            <button>
              {toggleOrderDetails ? (
                <FaAngleUp className="text-[1.25rem]" />
              ) : (
                <FaAngleDown className="text-[1.25rem]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Order Details */}
      {toggleOrderDetails && <Orders />}
    </section>
  )
}

export default PreviousOrders
