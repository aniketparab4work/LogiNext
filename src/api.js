const BASE_URL = "https://case-study-26cf.onrender.com";

export const fetchVehicles = async () => {
  const res = await fetch(`${BASE_URL}/api/vehicles`);
  return res.json();
};

export const fetchVehicleById = async (id) => {
  const res = await fetch(`${BASE_URL}/api/vehicles/${id}`);
  return res.json();
};

export const fetchVehiclesByStatus = async (status) => {
  const res = await fetch(`${BASE_URL}/api/vehicles/status/${status}`);
  return res.json();
};

export const fetchStatistics = async () => {
  const res = await fetch(`${BASE_URL}/api/statistics`);
  return res.json();
};
