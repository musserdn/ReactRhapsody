import { certifications, education, experience, resumeSkills } from "../data/resumeData";

function SkillSection({ title, skills }) {
  return <section className="resume-section"><h2 className="h5 fw-bold mb-3">{title}</h2><ul className="list-unstyled d-flex flex-wrap gap-2 mb-0">{skills.map((skill) => <li className="resume-skill" key={skill}>{skill}</li>)}</ul></section>;
}

function ResumeDetails() {
  return (
    <>
      <div className="row g-8">
        <aside className="col-12 lg:col-4">
          {resumeSkills.map(([title, skills]) => <SkillSection key={title} title={title} skills={skills} />)}
          <section className="resume-section"><h2 className="h5 fw-bold mb-3">Certifications</h2>{certifications.map(([title, provider, url], index) => <p className={index === certifications.length - 1 ? "mb-0" : "mb-2"} key={title}><a href={url} target="_blank" rel="noopener noreferrer">{title}</a><span className="d-block fg-secondary small">{provider}</span></p>)}</section>
          <section className="resume-section"><h2 className="h5 fw-bold mb-3">Education</h2>{education.map(([degree, field, school, gpa], index) => <div className={index === education.length - 1 ? "" : "mb-4"} key={degree}><h3 className="h6 fw-bold mb-1">{degree}</h3><p className="mb-1">{field}</p><p className="fg-secondary small mb-1">{school}</p><p className="fg-secondary small mb-0">{gpa}</p></div>)}</section>
        </aside>
        <div className="col-12 lg:col-8"><section className="resume-section professional-experience"><h2 className="h4 fw-bold mb-4">Professional Experience</h2>{experience.map(([company, title, dates, responsibilities]) => <article className="resume-accent mb-8" key={title}><p className="resume-label mb-1">{company}</p><h3 className="h5 fw-bold mb-1">{title}</h3><p className="resume-date mb-3">{dates}</p><ul className="mb-0">{responsibilities.map((responsibility, index) => <li className={index === responsibilities.length - 1 ? "" : "mb-2"} key={responsibility}>{responsibility}</li>)}</ul></article>)}<article className="resume-accent"><p className="resume-label mb-1">Earlier Career</p><h3 className="h5 fw-bold mb-1">Environmental Engineering</h3><p className="resume-date mb-3">Bay West | 7 years</p><p className="mb-0">Built an analytical and systems-oriented foundation through environmental engineering work before transitioning into enterprise operations, technology, and product leadership.</p></article></section></div>
      </div>
      <section className="resume-section leadership-approach mt-8"><h2 className="h4 fw-bold mb-3">Leadership Approach</h2><p className="mb-0">I start with the problem, use data to inform decisions, and make trade-offs explicit. I bring business and engineering partners together around clear priorities, practical solutions, and measurable outcomes. My combination of operational experience and technical fluency helps me connect strategic direction with execution in complex enterprise environments.</p></section>
    </>
  );
}

export default ResumeDetails;
