import { useState } from "react";
import { rankCliniciansForVisit } from "../services/rankCliniciansForVisit";
import { generateRandomLocation } from "../utils/randomLocation";

export const useClinicianDispatch = () => {
  const [rankedClinicians, setRankedClinicians] = useState([]);
  const [loading, setLoading] = useState(false);

  const dispatchVisit = async (address: string, labRequired: boolean) => {
    setLoading(true);

    await new Promise((r) => setTimeout(r, 600));

    const patientLocation = generateRandomLocation();

    const ranked = rankCliniciansForVisit(patientLocation, labRequired);

    setRankedClinicians(ranked);

    setLoading(false);
  };

  return { dispatchVisit, rankedClinicians, loading };
};
