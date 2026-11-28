import { Link, useRouteError } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();

  console.error(error);

  return (
    <main className="container py-5 text-center">
      <p className="text-uppercase fw-semibold fg-primary mb-2">Error</p>

      <h1 className="fs-4xl fw-bold mb-3">Ope! That's no good.</h1>

      <p className="fs-lg mb-3">Sorry, an unexpected error has occurred.</p>

      <p className="fg-secondary mb-4">
        <i>
          {error?.statusText ||
            error?.message ||
            "An unexpected error occurred."}
        </i>
      </p>

      <Link to="/" className="btn-solid theme-primary text-decoration-none d-inline-flex mb-7">
        Return home
      </Link>

      <img
        className="img-thumbnail rounded shadow-sm"
        src="https://placedog.net/300/250"
        alt="A dog"
        width="300"
        height="250"
        loading="lazy"
      />
    </main>
  );
}
