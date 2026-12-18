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
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider router={router} />
    </MotionConfig>
  );
}
