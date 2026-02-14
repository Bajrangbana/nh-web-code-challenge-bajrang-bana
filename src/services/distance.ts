const USE_MOCK = false;

export const calculateDistance = (from, to) => {
  if (USE_MOCK) return Math.floor(Math.random() * 100) + 1;

  const R = 3958.8;
  const toRad = (v: number) => (v * Math.PI) / 180;

  const dLat = toRad(to.lat - from.lat);
  const dLon = toRad(to.lng - from.lng);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(from.lat)) *
      Math.cos(toRad(to.lat)) *
      Math.sin(dLon / 2) ** 2;

  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};
