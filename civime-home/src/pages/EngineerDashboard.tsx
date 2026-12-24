import { Navigate } from "react-router";
import EngineerWorkspace from "../dashboard/EngineerWorkspace";
import { isEngineer, readCivimeUser } from "../auth/session";

export default function EngineerDashboard() {
  const user = readCivimeUser();
  const name = user?.full_name ?? user?.name;
  if (!name || !isEngineer(user)) {
    return <Navigate to={name ? "/customer/dashboard" : "/login"} replace />;
  }
  return <EngineerWorkspace />;
}
