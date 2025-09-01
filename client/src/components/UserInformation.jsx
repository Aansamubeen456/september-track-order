import React from "react";

const UserInformation = () => {
  return (
    <aside className="space-y-4">
      <div className="bg-white rounded-2xl shadow p-6">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-700 font-semibold">
            <span>A</span>
          </div>
          <div>
            <div className="font-semibold">
              <span>Aansa Mubeen</span>
            </div>
            <div className="text-sm text-slate-500">
              <span>mubbenansa1@gmail.com</span>
            </div>
            <div className="text-sm text-slate-500">
              <span>03155024727</span>
            </div>
          </div>
        </div>
      </div>

      {/* stats section */}
      <div className="grid grid-cols-2 gap-4">
        <Stat label="Pending" value={0} color="text-orange-600" />
        <Stat label="Confirmed" value={0} color="text-blue-600" />
        <Stat label="Dispatched" value={0} color="text-purple-600" />
        <Stat label="Delivered" value={0} color="text-green-600" />
      </div>
    </aside>
  );
};

export default UserInformation;

function Stat({ label, value, color }) {
  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <div className={`text-xs ${color} font-semibold`}>{label}</div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  );
}
