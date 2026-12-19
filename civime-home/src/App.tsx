import { useEffect, useState } from "react";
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

const router = createBrowserRouter([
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
]);

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5000/api/catalog")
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
      .finally(() => setReady(true));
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