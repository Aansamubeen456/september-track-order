import React, { useState } from 'react';

export default function OrderCard({ order, onTrack, onReview }) {
  const [open, setOpen] = useState(true);
  const pillColor = order.status?.toLowerCase().includes('deliver') ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700';
  return (
    <div className="border border-slate-200 rounded-2xl overflow-hidden">
      <div className="p-4 flex items-center gap-4">
        <div className="flex-1 grid grid-cols-2 md:grid-cols-5 gap-2">
          <Info label="ORDER NUMBER" value={order.orderNumber} />
          <Info label="TRACKING ID" value={order.trackingId} />
          <Info label="CREATION DATE" value={new Date(order.createdAt).toLocaleString()} />
          <Info label="COURIER" value={order.courier} />
          <div className="flex items-center">
            <span className={`px-3 py-1 rounded-full text-xs ${pillColor}`}>{order.status}</span>
          </div>
        </div>

        <button className="text-slate-600 hover:text-slate-900" onClick={() => setOpen(!open)} aria-label="Toggle details">
          {open ? '▾' : '▸'}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 p-4 md:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-semibold text-slate-700 mb-3">ORDER DETAIL</h4>
              <ul className="space-y-2">
                {order.items.map(it => (
                  <li key={it.id} className="flex items-center justify-between">
                    <div>{it.name} <span className="text-slate-500">x {it.qty}</span></div>
                    <div className="text-slate-700">Rs.{order.total}.0</div>
                  </li>
                ))}
              </ul>
              <div className="mt-4">
                <div className="text-sm font-semibold text-slate-700">Delivery Address</div>
                <div className="text-sm text-slate-600">{order.customer.address}</div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-700 mb-3">TRACKING HISTORY</h4>
              <div className="flex items-center gap-6">
                {order.history.map((h, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <div className="h-3 w-3 rounded-full bg-green-500 mb-2"></div>
                    <div className="text-xs text-slate-700">{h.label}</div>
                    <div className="text-[10px] text-slate-500">{h.at}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2">
            <button onClick={onTrack} className="px-4 py-2 rounded-xl bg-slate-900 text-white">Refresh Tracking</button>
            <button onClick={onReview} className="px-4 py-2 rounded-xl bg-white border border-slate-200">Write Review</button>
          </div>
        </div>
      )}
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div>
      <div className="text-[10px] text-slate-500">{label}</div>
      <div className="text-sm font-medium text-slate-800">{value}</div>
    </div>
  );
}
