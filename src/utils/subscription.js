const SUBSCRIPTION_KEY = "subscriptions";

const readSubscriptions = () => {
  try {
    const raw = localStorage.getItem(SUBSCRIPTION_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const writeSubscriptions = (data) => {
  localStorage.setItem(SUBSCRIPTION_KEY, JSON.stringify(data));
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("subscriptionsUpdated"));
  }
};

export const getSubscriptions = () => readSubscriptions();

export const saveSubscription = (payload) => {
  const existing = readSubscriptions();
  const next = [...existing, payload];
  writeSubscriptions(next);
  return payload;
};

export const getActiveSubscription = (userId, email) => {
  const list = readSubscriptions();
  if (!list.length) return null;
  const normalizedEmail = email ? email.toLowerCase() : "";
  const matches = list.filter((s) => {
    if (userId && s.userId === userId) return true;
    if (normalizedEmail && s.email?.toLowerCase() === normalizedEmail) return true;
    return false;
  });
  return matches.length ? matches[matches.length - 1] : null;
};
