import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import NavTabs from "./components/NavTabs";
import Header from "./components/Header";
import Footer from "./components/Footer";

const pageTitles = {
  "/": "Dan Musser | Product Leader",
  "/portfolio": "Projects | Dan Musser",
  "/resume": "Resume | Dan Musser",
  "/contact": "Contact | Dan Musser",
};

function App() {
  const location = useLocation();
  const mainRef = useRef(null);
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    document.title =
      pageTitles[location.pathname] ?? "Page Not Found | Dan Musser";

    if (mainRef.current) {
      mainRef.current.focus({ preventScroll: true });
    }
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <NavTabs />
      {isHomePage && <Header />}
      <main className="app-main" id="main-content" ref={mainRef} tabIndex="-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default App;
