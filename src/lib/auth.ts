import { getUser, updateUser } from "./mock/store";
import type { User } from "@/db/schema";

const STORAGE_KEY = "useme_mock_session";

export type SessionUser = Pick<
  User,
  "id" | "phone" | "name" | "role" | "preferredLanguage"
>;

export function getStoredSession(): SessionUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as SessionUser;
  } catch {
    return null;
  }
}

export function setStoredSession(user: SessionUser): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

export function clearStoredSession(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}

export function getSessionUser(): SessionUser {
  const stored = getStoredSession();
  if (stored) return stored;
  const user = getUser();
  return {
    id: user.id,
    phone: user.phone,
    name: user.name,
    role: user.role,
    preferredLanguage: user.preferredLanguage,
  };
}

export function updateSessionProfile(updates: Partial<User>): SessionUser {
  const updated = updateUser(updates);
  const session: SessionUser = {
    id: updated.id,
    phone: updated.phone,
    name: updated.name,
    role: updated.role,
    preferredLanguage: updated.preferredLanguage,
  };
  setStoredSession(session);
  return session;
}

// Server-compatible helpers (now just return mock user)
export async function createSession(user: SessionUser): Promise<void> {
  setStoredSession(user);
}

export async function getSession(): Promise<SessionUser | null> {
  return getStoredSession();
}

export async function clearSession(): Promise<void> {
  clearStoredSession();
}

export async function requireSessionUser(): Promise<SessionUser> {
  const session = getSessionUser();
  if (!session) {
    throw new Error("Unauthorized");
  }
  return session;
}

export async function getFullUser(): Promise<User | null> {
  return getUser();
}
