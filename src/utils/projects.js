const PROJECTS_KEY = "projects";

export const readProjects = () => {
  try {
    const raw = localStorage.getItem(PROJECTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const saveProjects = (next) => {
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(next));
  return next;
};

export const addProject = (data) => {
  const next = [
    {
      id: Date.now(),
      status: "Active",
      createdAt: new Date().toISOString(),
      ...data,
    },
    ...readProjects(),
  ];
  return saveProjects(next);
};

export const updateProject = (id, updates) => {
  const next = readProjects().map((p) => (p.id === id ? { ...p, ...updates } : p));
  return saveProjects(next);
};

export const removeProject = (id) => {
  const next = readProjects().filter((p) => p.id !== id);
  return saveProjects(next);
};
