import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);

const USERS_KEY = "users";
const CURRENT_KEY = "currentUser";

const seedAdmin = () => ({
  id: 1,
  name: "Admin",
  email: "admin@rise12.com",
  password: "admin123",
  role: "admin",
  createdAt: new Date().toISOString(),
});

const readUsers = () => {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const readCurrent = () => {
  try {
    const raw = localStorage.getItem(CURRENT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const initialUsers = useMemo(() => {
    if (typeof window === "undefined") return [];
    const normalized = readUsers().map((u) => ({
      ...u,
      role: u.role || (u.email === "admin@rise12.com" ? "admin" : "user"),
      createdAt: u.createdAt || new Date().toISOString(),
    }));
    const hasAdmin = normalized.some((u) => u.role === "admin");
    if (!hasAdmin) {
      return [...normalized, seedAdmin()];
    }
    return normalized;
  }, []);

  const [users, setUsers] = useState(initialUsers);
  const [currentUser, setCurrentUser] = useState(() => {
    if (typeof window === "undefined") return null;
    const raw = readCurrent();
    if (!raw) return null;
    const full = initialUsers.find((u) => u.id === raw.id || u.email === raw.email);
    return full
      ? { id: full.id, name: full.name, email: full.email, role: full.role }
      : { ...raw, role: raw.role || (raw.email === "admin@rise12.com" ? "admin" : "user") };
  });

  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem(CURRENT_KEY, JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    if (!currentUser) return;
    const full = users.find((u) => u.id === currentUser.id);
    if (full && full.role !== currentUser.role) {
      setCurrentUser({ id: full.id, name: full.name, email: full.email, role: full.role });
    }
  }, [users, currentUser]);

  const register = ({ name, email, password }) => {
    if (!name || !email || !password) {
      return { ok: false, message: "Please fill all fields." };
    }
    const normalizedEmail = email.toLowerCase();
    if (normalizedEmail === "admin@rise12.com") {
      return { ok: false, message: "Admin account cannot be registered. Please login as admin." };
    }
    const exists = users.some((u) => u.email.toLowerCase() === normalizedEmail);
    if (exists) {
      return { ok: false, message: "Email already registered." };
    }
    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      role: "user",
      createdAt: new Date().toISOString(),
    };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser({ id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role });
    return { ok: true };
  };

  const login = ({ email, password, role }) => {
    if (!email || !password) {
      return { ok: false, message: "Please enter email and password." };
    }
    const user = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!user) {
      return { ok: false, message: "Invalid credentials." };
    }
    const safeRole = user.role || (user.email === "admin@rise12.com" ? "admin" : "user");
    if (role && safeRole !== role) {
      return { ok: false, message: `This account is not ${role}.` };
    }
    setCurrentUser({ id: user.id, name: user.name, email: user.email, role: safeRole });
    return { ok: true };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const createUser = ({ name, email, password, role }) => {
    if (!name || !email || !password) {
      return { ok: false, message: "Please fill all fields." };
    }
    const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { ok: false, message: "Email already registered." };
    }
    const isAdminEmail = email.toLowerCase() === "admin@rise12.com";
    const nextRole = role || (isAdminEmail ? "admin" : "user");
    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      role: nextRole,
      createdAt: new Date().toISOString(),
    };
    setUsers((prev) => [...prev, newUser]);
    return { ok: true };
  };

  const updateUserRole = (id, role) => {
    setUsers((prev) => {
      const target = prev.find((u) => u.id === id);
      if (!target) return prev;
      if (target.role === "admin" && role !== "admin") {
        const adminCount = prev.filter((u) => u.role === "admin").length;
        if (adminCount <= 1) return prev;
      }
      return prev.map((u) => (u.id === id ? { ...u, role } : u));
    });
  };

  const removeUser = (id) => {
    setUsers((prev) => {
      const target = prev.find((u) => u.id === id);
      if (!target) return prev;
      if (target.role === "admin") {
        const adminCount = prev.filter((u) => u.role === "admin").length;
        if (adminCount <= 1) return prev;
      }
      return prev.filter((u) => u.id !== id);
    });
    if (currentUser && currentUser.id === id) {
      setCurrentUser(null);
    }
  };

  const value = useMemo(
    () => ({ currentUser, users, register, login, logout, createUser, updateUserRole, removeUser }),
    [currentUser, users]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
