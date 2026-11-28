import { socialLinks } from "../data/siteData";

const currentYear = new Date().getFullYear();

const brandClasses = {
  LinkedIn: "brand-linkedin",
  GitHub: "brand-github",
};

function Footer() {
  return (
    <footer className="container site-footer text-center py-8 mt-10 border-top">
      <nav
        className="d-flex justify-content-center gap-4"
        aria-label="Social media links"
      >
        {socialLinks.map(({ label, title, url, iconClass }) => (
          <a
            key={title}
            className="fg-secondary"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={title}
          >
            <i
              className={`${iconClass} fs-2xl ${brandClasses[title]}`}
              aria-hidden="true"
            ></i>
          </a>
        ))}
      </nav>

      <p className="fg-secondary small mt-3 mb-0">© {currentYear} Dan Musser</p>
    </footer>
  );
}

export default Footer;
