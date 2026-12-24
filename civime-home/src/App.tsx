import { lazy, Suspense, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { createBrowserRouter, RouterProvider } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Directory } from "./pages/Directory";
import { Detail } from "./pages/Detail";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Login, Register } from "./pages/Accounts";
import { NotFound } from "./pages/NotFound";
import { applyCatalogData } from "./data/catalog";

const CustomerDashboard = lazy(() => import("./pages/CustomerDashboard"));
const EngineerDashboard = lazy(() => import("./pages/EngineerDashboard"));

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const router = createBrowserRouter([
  // Public website (uses your normal Layout with header/footer)
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "projects", element: <Directory key="projects" /> },
      { path: "projects/:id", element: <Detail /> },
      { path: "engineers", element: <Directory key="engineers" people /> },
      { path: "engineers/:id", element: <Detail people /> },
      { path: "about", Component: About },
      { path: "contact", Component: Contact },
      { path: "login", element: <Login /> },
      { path: "login/reset", element: <Login reset /> },
      { path: "register", Component: Register },
      { path: "*", Component: NotFound },
    ],
  },

  // Signed-in customer workspace has its own navigation outside the public Layout.
  {
    path: "/customer/*",
    element: (
      <Suspense
        fallback={
          <div className="min-h-screen p-8 text-center text-forest" role="status">
            Loading your CIVIME workspace…
          </div>
        }
      >
        <CustomerDashboard />
      </Suspense>
    ),
  },
  {
    path: "/engineer/*",
    element: (
      <Suspense
        fallback={
          <div className="min-h-screen p-8 text-center text-forest" role="status">
            Loading your engineer workspace…
          </div>
        }
      >
        <EngineerDashboard />
      </Suspense>
    ),
  },
]);

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 5000);

    fetch(`${API_BASE_URL}/api/catalog`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("Backend not reachable");
        return res.json();
      })
      .then((data) => {
        applyCatalogData(data);
      })
      .catch((err) => {
        console.warn("Using fallback catalog data:", err);
      })
      .finally(() => {
        window.clearTimeout(timeout);
        setReady(true);
      });

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  if (!ready) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        Loading CIVIME...
      </div>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider router={router} />
    </MotionConfig>
  );
}
