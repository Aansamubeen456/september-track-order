import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import OrderHeading from "./OrderHeading";

export default function OrderTracking() {
  const [orderId, setOrderId] = useState("#");
  const [contactType, setContactType] = useState("phone");
  const [contactValue, setContactValue] = useState("");
  const [customerOrder, setCustomerOrder] = useState(null);

  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!orderId || !contactValue) {
      setErrorMessage("Please fill in all required fields.");
      setStatus(null);
      return;
    }

    console.log({ orderId, email: contactValue });
    setLoading(true);
    const orderDetails = await sendData({ orderId, email: contactValue });
    setLoading(false);
    // navigate to order details page
    navigate("/order-details", { state: { orderDetails, contactValue } });
  };

  const sendData = async (data) => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/track-order",
        data
      );
      const result = response.data;
      setCustomerOrder(result);
      console.log("Success:", result);
      setStatus("Your request has been submitted successfully!");
      return result;
    } catch (error) {
      console.error("Error submitting data:", error);
      if (error.response?.status === 404) {
        setErrorMessage(
          "Order not found. Please check your Order ID and contact info."
        );
      } else if (error.response?.status === 403) {
        setErrorMessage(`${error.response?.data?.message}`);
      } else {
        setErrorMessage(
          "There was an error submitting your request. Please try again."
        );
      }
      setStatus(null);
    }
  };

  return (
    <div className="  min-h-screen  flex flex-col items-center justify-center p-6">
      <OrderHeading />

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-6 w-full max-w-md space-y-4"
      >
        {/* show error message */}
        {errorMessage && (
          <div className="mb-4 w-full max-w-md bg-red-100 text-red-700 p-3 rounded shadow text-sm font-medium">
            {errorMessage}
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
              const value = e.target.value;
              setOrderId(value.trim() === "" ? "#" : value);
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
              checked={contactType === "phone"}
              onChange={() => {
                setContactType("phone");
                setContactValue("");
              }}
            />
            <span>Phone Number</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="radio"
              name="contactType"
              value="email"
              checked={contactType === "email"}
              onChange={() => {
                setContactType("email");
                setContactValue("");
              }}
            />
            <span>Email</span>
          </label>
        </div>

        {/* Contact Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Enter {contactType === "phone" ? "Phone Number" : "Email"}
          </label>
          <input
            type={contactType === "phone" ? "tel" : "email"}
            value={contactValue}
            onChange={(e) => {
              if (contactType === "phone") {
                const digitsOnly = e.target.value
                  .replace(/\D/g, "")
                  .slice(0, 11);
                setContactValue(digitsOnly);
              } else {
                setContactValue(e.target.value);
              }
            }}
            className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:ring-black focus:border-black"
            pattern={contactType === "phone" ? "\\d{11}" : undefined}
            title={
              contactType === "phone"
                ? "Please enter exactly 11 digits"
                : undefined
            }
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            {contactType === "phone"
              ? "Please enter the same contact you provided while placing the order"
              : ""}
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 transition flex items-center justify-center"
          disabled={loading}
        >
          {loading ? (
            <svg
              className="animate-spin h-6 w-6 text-white"
              viewBox="0 0 100 100"
              xmlns="http://www.w3.org/2000/svg"
              fill="white"
            >
              {[...Array(8)].map((_, i) => {
                const angle = i * 45;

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
                );
              })}
            </svg>
          ) : (
            "Track It"
          )}
        </button>
      </form>

      {/* Status Message */}
      {status && (
        <div className="mt-6 text-green-600 font-medium">{status}</div>
      )}
    </div>
  );
}
