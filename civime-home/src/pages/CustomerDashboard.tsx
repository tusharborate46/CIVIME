import { Navigate } from "react-router";
import CustomerWorkspace from "../dashboard/CustomerWorkspace";

const USER_STORAGE_KEY = "civime_user";
const DASHBOARD_ROLES = new Set(["customer", "engineer", "provider"]);

function hasSignedInAccount(): boolean {
  try {
    const saved = JSON.parse(localStorage.getItem(USER_STORAGE_KEY) ?? "null");
    const name = typeof saved?.full_name === "string" ? saved.full_name : saved?.name;
    return typeof name === "string" && DASHBOARD_ROLES.has(saved?.role);
  } catch {
    return false;
  }
}

export default function CustomerDashboard() {
  if (!hasSignedInAccount()) {
    return <Navigate to="/login" replace />;
  }

  return <CustomerWorkspace />;
}
