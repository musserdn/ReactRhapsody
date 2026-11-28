function Project({ imgSrc, title, description, projectLink, repositoryLink }) {
  const isRepositoryOnly = !projectLink || projectLink === repositoryLink;

  return (
    <div className="col-12 md:col-6 lg:col-4">
      <article className="card h-100 shadow-sm project-card">
        {projectLink && (
          <a
            href={projectLink}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link text-decoration-none"
            aria-label={`View ${title} ${isRepositoryOnly ? "repository" : "live project"}`}
          >
            <img
              src={imgSrc}
              className="card-img-top project-img img-fluid"
              alt={`Screenshot of ${title}`}
              width="640"
              height="360"
              loading="lazy"
            />

            <div className="card-body">
              <h2 className="card-title h5">{title}</h2>
              <p className="card-text fg-secondary">{description}</p>
              <span className="project-cta mt-auto">
                {isRepositoryOnly ? "View source" : "Explore project"}{" "}
                <span aria-hidden="true">→</span>
              </span>
            </div>
          </a>
        )}

        {repositoryLink && repositoryLink !== projectLink && (
          <div className="card-footer bg-transparent border-top-0">
            <a
              className="btn-outline theme-primary d-inline-flex"
              href={repositoryLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="bi bi-github me-2" aria-hidden="true"></i>
              View source
            </a>
          </div>
        )}

        {!projectLink && (
          <div className="card-body">
            <h2 className="card-title h5">{title}</h2>
            <p className="card-text fg-secondary">{description}</p>
          </div>
        )}
      </article>
    </div>
  );
}

export default Project;
