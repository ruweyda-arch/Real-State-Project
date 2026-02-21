import { movies } from "../Data/properties";

const SERVICES_KEY = "servicesContent";

const readServices = () => {
  try {
    const raw = localStorage.getItem(SERVICES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const writeServices = (data) => {
  localStorage.setItem(SERVICES_KEY, JSON.stringify(data));
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("servicesUpdated"));
  }
};

export const getServicesList = () => {
  const stored = readServices();
  return Array.isArray(stored) && stored.length > 0 ? stored : movies;
};

export const saveServicesList = (list) => {
  writeServices(list);
  return list;
};

export const clearServicesContent = () => {
  localStorage.removeItem(SERVICES_KEY);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("servicesUpdated"));
  }
};
