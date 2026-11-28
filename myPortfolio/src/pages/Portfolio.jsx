import Project from "../components/Project";
import { portfolioProjects } from "../data/siteData";

export default function Portfolio() {
  return (
    <section className="container py-10" aria-labelledby="portfolio-heading">
      <div className="mb-7">
        <h1 id="portfolio-heading" className="fw-bold">
          Selected Projects
        </h1>
        <p className="fg-secondary mb-0">
          A selection of products and technical projects I have built.
        </p>
      </div>

      <div className="row g-7">
        {portfolioProjects.map(
          ({ title, description, imgSrc, projectLink, repositoryLink }) => (
            <Project
              key={title}
              title={title}
              description={description}
              imgSrc={imgSrc}
              projectLink={projectLink}
              repositoryLink={repositoryLink}
            />
          ),
        )}
      </div>
    </section>
  );
}
