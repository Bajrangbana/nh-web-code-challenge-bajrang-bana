import { clinicians } from "../data/clinicians";
import { labs } from "../data/labs";
import { calculateDistance } from "./distance";

export const rankCliniciansForVisit = (patientCoords, labRequired) => {
  return clinicians
    .map((clinician) => {
      const homeToPatient = calculateDistance(clinician.coords, patientCoords);

      let totalDistance = homeToPatient * 2;
      let selectedLabName: string | null = null;

      if (labRequired) {
        let bestLabDistance = Infinity;

        labs.forEach((lab) => {
          const patientToLab = calculateDistance(patientCoords, lab.coords);

          const labToHome = calculateDistance(lab.coords, clinician.coords);

          const routeDistance = homeToPatient + patientToLab + labToHome;

          if (routeDistance < bestLabDistance) {
            bestLabDistance = routeDistance;
            selectedLabName = lab.name;
          }
        });

        totalDistance = bestLabDistance;
      }

      return {
        name: clinician.name,
        address: clinician.address,
        totalDistance,
        lab: selectedLabName,
      };
    })
    .sort((a, b) => a.totalDistance - b.totalDistance);
};
