import React, { useEffect, useMemo, useState } from "react";
import { fetchOrders, track, submitReview } from "./api";
import LeftPanel from "./components/LeftPanel";
import RightPanel from "./components/RightPanel";
import ReviewModal from "./components/ReviewModal";

export default function App() {
  const [statusTab, setStatusTab] = useState("active"); // 'active' | 'previous'
  const [search, setSearch] = useState("");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [defaultCourier, setDefaultCourier] = useState(
    localStorage.getItem("defaultCourier") || "Leopards"
  );
  const [reviewFor, setReviewFor] = useState(null);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const data = await fetchOrders(statusTab, search);
        setOrders(data);
      } finally {
        setLoading(false);
      }
    })();
  }, [statusTab, search]);

  const counts = useMemo(() => {
    const c = { pending: 0, confirmed: 0, dispatched: 0, delivered: 0 };
    orders.forEach((o) => {
      const s = (o.status || "").toLowerCase();
      if (s.includes("pending")) c.pending++;
      if (s.includes("confirm")) c.confirmed++;
      if (s.includes("dispatch")) c.dispatched++;
      if (s.includes("deliver")) c.delivered++;
    });
    return c;
  }, [orders]);

  const onSaveCourier = (val) => {
    setDefaultCourier(val);
    localStorage.setItem("defaultCourier", val);
  };

  const onTrack = async (o) => {
    const courier = o.courier || defaultCourier;
    const numbers = [o.trackingId];
    const data = await track(courier, numbers);
    alert("Tracking API called. Check console for result.");
    console.log("Tracking result:", data);
  };

  const onSendReview = async (payload) => {
    await submitReview(payload);
    setReviewFor(null);
    alert("Thanks! Your feedback has been saved (demo).");
  };

  return (
    <div className="min-h-screen">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-semibold">Order Tracking</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-[320px,1fr] gap-6 p-4">
        <LeftPanel
          user={
            orders[0]?.customer || { name: "Customer", phone: "—", email: "—" }
          }
          counts={counts}
          defaultCourier={defaultCourier}
          onSaveCourier={onSaveCourier}
        />

        <RightPanel
          statusTab={statusTab}
          setStatusTab={setStatusTab}
          search={search}
          setSearch={setSearch}
          orders={orders}
          loading={loading}
          onTrack={onTrack}
          onReview={(o) => setReviewFor(o)}
        />
      </main>

      {reviewFor && (
        <ReviewModal
          order={reviewFor}
          onClose={() => setReviewFor(null)}
          onSubmit={onSendReview}
        />
      )}
    </div>
  );
}
