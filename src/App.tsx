import { PatientAddressForm } from "./components/PatientAddressForm";
import { ClinicianList } from "./components/ClinicianList";
import { useClinicianDispatch } from "./hooks/useClinicianDispatch";

export default function App() {
  const { dispatchVisit, rankedClinicians, loading } = useClinicianDispatch();

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <h1 className="text-2xl font-bold">Clinician Dispatch Dashboard</h1>
          <p className="text-sm text-gray-500">
            Clinician assignment based on total travel distance
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8 space-y-2">
        <PatientAddressForm onSubmit={dispatchVisit} />
        <ClinicianList rankedClinicians={rankedClinicians} loading={loading} />
      </div>
    </div>
  );
}
