const BASE = { lat: 44.9778, lng: -93.265 };

export const generateRandomLocation = () => {
  const r = 100 / 111;
  const u = Math.random();
  const v = Math.random();

  const w = r * Math.sqrt(u);
  const t = 2 * Math.PI * v;

  return {
    lat: BASE.lat + w * Math.cos(t),
    lng: BASE.lng + w * Math.sin(t),
  };
};
