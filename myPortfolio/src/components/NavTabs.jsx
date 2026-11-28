import { useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import NavOverflow from "bootstrap/js/dist/nav-overflow.js";
import { navigationItems } from "../data/siteData";

function NavTabs() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const navOverflowRef = useRef(null);

  useEffect(() => {
    const wrapper = navOverflowRef.current;
    const navOverflow = NavOverflow.getOrCreateInstance(wrapper, {
      threshold: 2,
      moreText: false,
    });

    const handleOverflowNavigation = (event) => {
      if (!(event.target instanceof Element)) return;

      const link = event.target.closest(".nav-overflow-menu a[href]");
      if (!link) return;

      event.preventDefault();
      navigate(link.getAttribute("href"));
    };

    wrapper.addEventListener("click", handleOverflowNavigation);

    return () => {
      wrapper.removeEventListener("click", handleOverflowNavigation);
      navOverflow.dispose();
    };
  }, [navigate]);

  return (
    <nav className="navbar navbar-expand" aria-label="Primary navigation">
      <div className="container">
        <Link
          className="navbar-brand fw-bold d-flex align-items-center gap-2"
          to="/"
          aria-label="Dan Musser home"
        >
          <img
            src="https://img.icons8.com/hatch/64/mario.png"
            alt=""
            width="30"
            height="30"
          />
          <span>Dan Musser</span>
        </Link>

        <div
          className="nav-overflow ms-auto"
          data-bs-toggle="nav-overflow"
          ref={navOverflowRef}
        >
          <ul className="nav navbar-nav flex-row flex-nowrap justify-content-end gap-1">
            {navigationItems.map(({ label, path }) => {
              const isActive = pathname === path;

              return (
                <li className="nav-item" key={path}>
                  <Link
                    to={path}
                    className={`nav-link px-1 ${
                      isActive
                        ? "active fw-bold fg-primary border-bottom border-2 border-primary"
                        : "fg-secondary"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default NavTabs;
