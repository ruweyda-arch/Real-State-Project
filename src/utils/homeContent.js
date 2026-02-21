import { featured, list, Awards, location, team } from "../Data/properties";

const HOME_KEY = "homeContent";

const defaultPricing = [
  {
    plan: "Basic",
    price: "29",
    ptext: "per user, per month",
    list: [
      { status: "yes", text: "99.5% Uptime Guarantee" },
      { status: "yes", text: "120GB CDN Bandwidth" },
      { status: "yes", text: "5GB Cloud Storage" },
      { status: "no", text: "Personal Help Support" },
      { status: "no", text: "Enterprise SLA" },
    ],
  },
  {
    best: "Best Value",
    plan: "Standard",
    price: "49",
    ptext: "per user, per month",
    list: [
      { status: "yes", text: "99.5% Uptime Guarantee" },
      { status: "yes", text: "150GB CDN Bandwidth" },
      { status: "yes", text: "10GB Cloud Storage" },
      { status: "yes", text: "Personal Help Support" },
      { status: "no", text: "Enterprise SLA" },
    ],
  },
  {
    plan: "Platinum",
    price: "79",
    ptext: "2 user, per month",
    list: [
      { status: "yes", text: "100% Uptime Guarantee" },
      { status: "yes", text: "200GB CDN Bandwidth" },
      { status: "yes", text: "20GB Cloud Storage" },
      { status: "yes", text: "Personal Help Support" },
      { status: "yes", text: "Enterprise SLA" },
    ],
  },
];

const defaults = {
  featured,
  list,
  awards: Awards,
  location,
  team,
  pricing: defaultPricing,
};

const readHomeContent = () => {
  try {
    const raw = localStorage.getItem(HOME_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};

const writeHomeContent = (data) => {
  localStorage.setItem(HOME_KEY, JSON.stringify(data));
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("homeContentUpdated"));
  }
};

export const getHomeSection = (key) => {
  const stored = readHomeContent();
  return stored[key] && Array.isArray(stored[key]) ? stored[key] : defaults[key] || [];
};

export const saveHomeSection = (key, value) => {
  const stored = readHomeContent();
  const next = { ...stored, [key]: value };
  writeHomeContent(next);
  return value;
};

export const clearHomeContent = () => {
  localStorage.removeItem(HOME_KEY);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("homeContentUpdated"));
  }
};
