import { isRouteErrorResponse, Link, useRouteError } from "react-router-dom";

export default function ErrorPage({ isNotFound: isCatchAllNotFound = false }) {
  const error = useRouteError();
  const isNotFound =
    isCatchAllNotFound || (isRouteErrorResponse(error) && error.status === 404);

  return (
    <section className="container py-5 text-center" aria-labelledby="error-heading">
      <p className="text-uppercase fw-semibold fg-primary mb-2">
        {isNotFound ? "404" : "Error"}
      </p>

      <h1 id="error-heading" className="fs-4xl fw-bold mb-3">
        {isNotFound ? "Page Not Found" : "Something went wrong"}
      </h1>

      <p className="fs-lg mb-4">
        {isNotFound
          ? "The page you're looking for doesn't exist or may have moved."
          : "An unexpected error occurred. Try returning home or refresh the page."}
      </p>

      <Link
        to="/"
        className="btn-solid theme-primary text-decoration-none d-inline-flex mb-7"
      >
        Return home
      </Link>

      {!isNotFound && (
        <p className="fg-secondary mb-4">
          {error?.statusText || error?.message || "Please try again."}
        </p>
      )}

      {isNotFound && (
        <img
          className="img-thumbnail rounded shadow-sm"
          src="https://placedog.net/300/250"
          alt="A dog relaxing outdoors"
          width="300"
          height="250"
          loading="lazy"
        />
      )}
    </section>
  );
}
