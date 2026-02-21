const MESSAGES_KEY = "messages";

export const readMessages = () => {
  try {
    const raw = localStorage.getItem(MESSAGES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const saveMessage = (data) => {
  const next = [
    {
      id: Date.now(),
      createdAt: new Date().toISOString(),
      ...data,
    },
    ...readMessages(),
  ];
  localStorage.setItem(MESSAGES_KEY, JSON.stringify(next));
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("messagesUpdated"));
  }
  return next;
};

export const deleteMessage = (id) => {
  const next = readMessages().filter((m) => m.id !== id);
  localStorage.setItem(MESSAGES_KEY, JSON.stringify(next));
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("messagesUpdated"));
  }
  return next;
};
