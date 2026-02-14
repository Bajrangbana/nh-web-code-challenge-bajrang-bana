export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Location {
  name: string;
  address: string;
  coords: Coordinates;
}

export interface RankedClinician {
  name: string;
  address: string;
  totalDistance: number;
}
