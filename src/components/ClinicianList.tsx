import ClinicianCard from "./ClinicianCard";

export const ClinicianList = ({ rankedClinicians, loading }) => {
  const best = rankedClinicians?.[0];

  if (loading)
    return (
      <div className="bg-white p-6 rounded-2xl shadow">
        Finding best clinician...
      </div>
    );

  if (!rankedClinicians.length) return null;

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl shadow divide-y max-h-[500px] overflow-y-auto">
        {rankedClinicians.map((c, index) => (
          <ClinicianCard Clinician={c} isNearest={index === 0} />
        ))}
      </div>
    </div>
  );
};
