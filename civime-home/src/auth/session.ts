export type CivimeUser = {
  id?: string;
  full_name?: string;
  name?: string;
  email?: string;
  phone?: string;
  role?: string;
  location?: string;
  specialization?: string;
  qualifications?: string;
};

export const USER_STORAGE_KEY = "civime_user";

export function readCivimeUser(): CivimeUser | null {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(USER_STORAGE_KEY) ?? "null");
    if (!value || typeof value !== "object") return null;
    return value as CivimeUser;
  } catch {
    return null;
  }
}

export function isEngineer(user: CivimeUser | null): boolean {
  return user?.role === "engineer" || user?.role === "provider";
}

export function dashboardPath(user: CivimeUser | null): string {
  return isEngineer(user) ? "/engineer/dashboard" : "/customer/dashboard";
}

export function accountName(user: CivimeUser | null): string {
  return user?.full_name?.trim() || user?.name?.trim() || "My account";
}

export function accountInitials(user: CivimeUser | null): string {
  const initials = accountName(user)
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  return initials || "C";
}
