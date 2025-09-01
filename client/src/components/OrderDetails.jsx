import React from "react";
import UserInformation from "./components/UserInformation";
import TrackingDetails from "./components/TrackingDetails";

const OrderDetails = () => {
  return (
    <div className="min-h-screen">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-semibold">Order Tracking</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-[320px,1fr] gap-6 p-4">
        <UserInformation />
        <TrackingDetails />
      </main>
    </div>
  );
};

export default OrderDetails;
