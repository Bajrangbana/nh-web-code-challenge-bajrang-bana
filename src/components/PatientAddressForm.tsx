import { useState } from "react";

export const PatientAddressForm = ({ onSubmit }) => {
  const [address, setAddress] = useState("");
  const [labRequired, setLabRequired] = useState(false);

  return (
    <div className="bg-white p-6 rounded-2xl space-y-4">
      <h2 className="text-lg font-semibold">Patient Visit Details</h2>

      <input
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        placeholder="Enter patient address"
        className="w-full border px-3 py-2 rounded-lg"
      />

      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-700">
          Lab Drop-off Required
        </span>

        <button
          onClick={() => setLabRequired(!labRequired)}
          className={`w-14 h-7 flex items-center rounded-full p-1 transition
          ${labRequired ? "bg-blue-600" : "bg-gray-300"}`}
        >
          <div
            className={`bg-white w-5 h-5 rounded-full shadow-md transform transition
            ${labRequired ? "translate-x-7" : ""}`}
          />
        </button>
      </div>

      <button
        disabled={!address}
        onClick={() => onSubmit(address, labRequired)}
        className="w-full bg-blue-600 text-white py-3 rounded-lg disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed"
      >
        Find Optimal Clinician
      </button>
    </div>
  );
};
