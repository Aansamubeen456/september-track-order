import React from "react";
import { Link } from "react-router-dom";

const OrderHeading = () => {
  return (
    <>
      {/* Heading */}
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Order Tracking</h1>

      {/* Breadcrumb */}
      <nav className="text-sm text-gray-600 mb-6">
        <Link to="https://mmall.pk/">
          <span className="hover:underline cursor-pointer">Home</span> /{" "}
        </Link>
        <span>Order Tracking</span>
      </nav>
    </>
  );
};

export default OrderHeading;
