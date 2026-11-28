import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="container py-8 lg:py-12">
      <div className="row justify-content-center text-center">
        <div className="col-12 lg:col-9">
          <p className="text-uppercase fw-semibold fg-primary mb-2">
            Product Leadership · Technology · Operations
          </p>

          <h1 className="hero-title fs-5xl fw-bold mb-4">
            I build products that drive business results.
          </h1>

          <p className="fs-lg fg-2 mb-7 mx-auto">
            I combine product strategy, operational expertise, and technical
            depth to turn complex problems into scalable solutions.
          </p>

          <div className="d-flex flex-column sm:flex-row justify-content-center gap-3">
            <Link
              to="/portfolio"
              className="btn-solid theme-primary text-decoration-none"
            >
              Explore My Work
            </Link>

            <Link
              to="/resume"
              className="btn-outline theme-primary text-decoration-none"
            >
              View My Resume
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
