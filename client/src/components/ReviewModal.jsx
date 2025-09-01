import React, { useState } from 'react';

export default function ReviewModal({ order, onClose, onSubmit }) {
  const [itemRating, setItemRating] = useState(0);
  const [itemReview, setItemReview] = useState('');
  const [courierRating, setCourierRating] = useState(0);
  const [courierReview, setCourierReview] = useState('');

  const submit = (e) => {
    e.preventDefault();
    onSubmit({
      orderId: order.id,
      trackingId: order.trackingId,
      itemRating,
      itemReview,
      courierRating,
      courierReview
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full p-6">
        <div className="text-blue-600 font-semibold mb-4">Add Review</div>

        <div className="border-t mb-4" />

        <div className="mb-4">
          <div className="font-semibold mb-2">Line Item Review</div>
          <div className="flex items-center justify-between">
            <div className="text-sm">{order.items[0].name}</div>
            <Stars value={itemRating} onChange={setItemRating} />
          </div>
          <textarea
            className="mt-2 w-full rounded-xl border border-slate-200 p-2"
            placeholder="Review"
            rows={3}
            value={itemReview}
            onChange={(e) => setItemReview(e.target.value)}
          />
        </div>

        <div className="border-t my-4" />

        <div className="mb-4">
          <div className="font-semibold mb-2">Courier Review</div>
          <div className="flex items-center justify-between">
            <div className="text-sm">{order.courier}</div>
            <Stars value={courierRating} onChange={setCourierRating} />
          </div>
          <textarea
            className="mt-2 w-full rounded-xl border border-slate-200 p-2"
            placeholder="Review"
            rows={3}
            value={courierReview}
            onChange={(e) => setCourierReview(e.target.value)}
          />
        </div>

        <div className="mt-6 flex items-center justify-end gap-2">
          <button className="px-4 py-2 rounded-xl border" onClick={onClose}>Close</button>
          <button className="px-4 py-2 rounded-xl bg-slate-900 text-white" onClick={submit}>Save Feedback</button>
        </div>
      </div>
    </div>
  );
}

function Stars({ value, onChange }) {
  return (
    <div className="flex gap-1">
      {[1,2,3,4,5].map(n => (
        <button
          key={n}
          className={`text-xl ${n <= value ? 'text-yellow-500' : 'text-slate-300'}`}
          aria-label={`${n} star`}
          onClick={() => onChange(n)}
        >★</button>
      ))}
    </div>
  );
}
