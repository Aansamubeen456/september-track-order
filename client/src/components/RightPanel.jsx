import React, { useState } from 'react'
import { FaSearch } from 'react-icons/fa'
import ActiveOrders from './ActiveOrders'
import PreviousOrders from './PreviousOrders'
import SingleOrderDetail from './Orders/SingleOrderDetail'
import SingleOrderTrackingHistory from './Orders/SingleOrderTrackingHistory'

const RightPanel = () => {
  const [activeTab, setActiveTab] = useState('previous')

  return (
    <section
      className="w-full rounded-2xl shadow p-4 md:p-6"
      style={{ backgroundColor: '#FAFAFA' }}
    >
      {/* top buttons and search bar */}
      <div className="bg-white flex justify-between p-4 shadow-sm rounded-lg mb-6 space-x-4">
        {/* buttons */}
        <div className="flex gap-2">
          <button
            className={`p-2 rounded-md ${
              activeTab === 'active' ? 'bg-slate-100 text-slate-500' : ''
            }`}
            onClick={() => setActiveTab('active')}
          >
            Active Orders
          </button>
          <button
            className={`p-2 rounded-md ${
              activeTab === 'previous' ? 'bg-slate-100 text-slate-500' : ''
            }`}
            onClick={() => setActiveTab('previous')}
          >
            Previous Orders
          </button>
        </div>

        {/* search bar */}
        <div className="flex items-center ml-auto space-x-2 bg-gray-100 rounded-md px-3 py-2">
          <FaSearch className=" text-slate-600" />
          <input
            type="text"
            placeholder="Search Order"
            className="search-input bg-transparent border-none outline-none"
          />
        </div>
      </div>

      {/* Content section */}
      <div>
        {activeTab === 'active' && <ActiveOrders />}
        {activeTab === 'previous' && <PreviousOrders />}
      </div>
    </section>
  )
}

export default RightPanel
