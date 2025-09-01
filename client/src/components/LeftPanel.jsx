import React from "react";
import mmallLogo from "../../assets/mmall logo.png";

const LeftPanel = ({ orderDetails, contactValue }) => {
  // const user = orderDetails?.customer || {};
  // const counts = orderDetails?.statusCounts || {
  //   pending: 0,
  //   confirmed: 0,
  //   dispatched: 0,
  //   delivered: 0,
  // };
  const {
    createdAt,
    fulfillmentStatus,
    total: { amount: totalAmount },
    shippingAddress: { address1, name, phone },
    items: [
      {
        name: itemName,
        sku,
        lineTotal: { amount: lineAmount },
        image,
      },
    ],
    tracking: [
      {
        tracking: [{ number: trackingNumber, company: trackingCompany }],
      },
    ],
  } = orderDetails;
  console.log(trackingNumber);
  console.log(name);
  console.log(contactValue);

  return (
    <aside className="space-y-4 bg-white rounded-2xl shadow p-6 flex flex-col items-center">
      <div>
        <img src={mmallLogo} alt="M-Mall Logo" className="h-20 w-auto" />
      </div>

      <div
        style={{ backgroundColor: "#f1f2ffb8" }}
        className="bg-white rounded-2xl shadow p-6 flex flex-col items-center gap-4 w-64"
      >
        <div className="w-16 h-16 rounded-full bg-sky-200 flex items-center justify-center text-xl font-bold text-slate-700">
          {name?.slice(0, 2).toUpperCase() || "UN"}
        </div>
        <div className="text-lg font-semibold text-center">
          {name?.split(" ").slice(0, 2).join(" ")}
        </div>

        {/* Divider */}
        <div className="w-full border-t border-slate-300"></div>

        {/* Contact Info */}
        <div className="flex flex-col items-center text-sm text-slate-500 gap-1">
          <div>{phone}</div>
          <div>{contactValue}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Stat label="Pending" value={0} color="text-orange-600" />
        <Stat label="Confirmed" value={0} color="text-blue-600" />
        <Stat label="Dispatched" value={0} color="text-purple-600" />
        <Stat label="Delivered" value={0} color="text-green-600" />
      </div>
    </aside>
  );
};

export default LeftPanel;

// export default function LeftPanel({ user, counts, defaultCourier, onSaveCourier }) {
//   const [val, setVal] = React.useState(defaultCourier);

//   return (
//     <aside className="space-y-4">
//       <div className="bg-white rounded-2xl shadow p-6">
//         <div className="flex items-center gap-4">
//           <div className="h-12 w-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-700 font-semibold">
//             {user?.name?.[0]?.toUpperCase() || 'U'}
//           </div>
//           <div>
//             <div className="font-semibold">{user?.name}</div>
//             <div className="text-sm text-slate-500">{user?.phone}</div>
//             <div className="text-sm text-slate-500">{user?.email}</div>
//           </div>
//         </div>
//       </div>

//       <div className="grid grid-cols-2 gap-4">
//         <Stat label="Pending" value={counts.pending} color="text-orange-600" />
//         <Stat label="Confirmed" value={counts.confirmed} color="text-blue-600" />
//         <Stat label="Dispatched" value={counts.dispatched} color="text-purple-600" />
//         <Stat label="Delivered" value={counts.delivered} color="text-green-600" />
//       </div>

//     </aside>
//   );
// }

function Stat({ label, value, color }) {
  return (
    <div
      className=" rounded-2xl flex flex-col items-center shadow p-4"
      style={{ backgroundColor: "#f1f2ffb8" }}
    >
      <div className={`text-xs ${color} font-semibold`}>{label}</div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  );
}
