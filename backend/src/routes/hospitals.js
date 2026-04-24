const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");

const hospitals = [
  {
    id: 1,
    name: "City Care Hospital",
    locality: "Central City",
    emergency: true,
    lat: 13.0827,
    lng: 80.2707,
  },
  {
    id: 2,
    name: "Green Life Medical",
    locality: "South Park",
    emergency: false,
    lat: 13.0100,
    lng: 80.2000,
  },
  {
    id: 3,
    name: "Prime Trauma Center",
    locality: "North End",
    emergency: true,
    lat: 13.0900,
    lng: 80.2500,
  },
];

const toRadians = (degrees) => (degrees * Math.PI) / 180;

const distanceInKm = (lat1, lng1, lat2, lng2) => {
  const earthRadiusKm = 6371;
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return earthRadiusKm * c;
};

// Protect the GET hospitals route with Supabase JWT verification
router.get("/", verifyToken, (req, res) => {
  const { lat, lng } = req.query;
  let result = hospitals.map((hospital) => ({
    ...hospital,
    distanceKm: hospital.distanceKm ?? 0,
  }));

  if (lat && lng) {
    const userLat = Number(lat);
    const userLng = Number(lng);
    result = result
      .map((hospital) => ({
        ...hospital,
        distanceKm: Number(distanceInKm(userLat, userLng, hospital.lat, hospital.lng).toFixed(1)),
      }))
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }

  res.json({ hospitals: result });
});

module.exports = router;