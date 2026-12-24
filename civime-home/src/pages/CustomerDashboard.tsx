import { Navigate } from "react-router";
import CustomerWorkspace from "../dashboard/CustomerWorkspace";
import { isEngineer, readCivimeUser } from "../auth/session";

export default function CustomerDashboard() {
  const user = readCivimeUser();
  const name = user?.full_name ?? user?.name;
  if (isEngineer(user)) {
    return <Navigate to="/engineer/dashboard" replace />;
  }
  if (!name || user?.role !== "customer") {
    return <Navigate to="/login" replace />;
  }

  return <CustomerWorkspace />;
}
