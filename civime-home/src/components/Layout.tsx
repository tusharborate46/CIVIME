import { useRef, useEffect } from "react";
import { Outlet, ScrollRestoration, useLocation } from "react-router";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { ProjectSavesProvider } from "./ProjectSaves";
import { AiPet } from "./AiPet";

export function Layout() {
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);
  const previous = useRef(pathname);
  const home = pathname === "/";

  useEffect(() => {
    const title = main.current?.querySelector("h1")?.textContent ?? "Marketplace";
    document.title = home ? "CIVIME – Build Better. Build Smarter." : title + " | CIVIME";
    if (previous.current !== pathname) {
      main.current?.focus({ preventScroll: true });
      previous.current = pathname;
    }
  }, [pathname, home]);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 bg-white px-5 py-3 focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Skip to content
      </a>
      <Header key={pathname} home={home} />
      <main id="main" ref={main} tabIndex={-1}>
        <ProjectSavesProvider>
          <Outlet />
        </ProjectSavesProvider>
      </main>
      <Footer />
      <AiPet />
      <ScrollRestoration />
    </>
  );
}
