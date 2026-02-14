const ClinicianCard = ({ Clinician, isNearest }) => {
  return (
    <div className="p-4 flex justify-between">
      <div>
        <p className="font-medium">{Clinician.name}</p>
        <p className="text-xs text-gray-500">{Clinician.address}</p>
        {isNearest && (
          <span className="text-xs text-green-600 font-semibold">
            BEST MATCH
          </span>
        )}
      </div>

      <span>{Clinician.totalDistance.toFixed(2)} mi</span>
    </div>
  );
};

export default ClinicianCard;
