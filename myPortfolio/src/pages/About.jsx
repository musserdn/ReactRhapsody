export default function About() {
  return (
    <section className="container py-12" aria-labelledby="about-heading">
      <div className="row g-8 align-items-start">
        <div className="col-12 md:col-4 text-center md:text-start">
          <img
            src="/assets/dm.png"
            alt="Dan Musser"
            className="img-fluid rounded-5 shadow-sm border mb-6 mx-auto md:mx-0"
            width="300"
            height="300"
          />

          <h2 className="h4 fw-bold mb-3">Beyond Work</h2>

          <p className="fg-secondary">
            Outside of work, I enjoy hiking, biking, skiing, paddleboarding,
            gardening, cooking, and baking. I also spend plenty of time with
            Chloe, our chocolate Lab and German Shorthaired Pointer mix.
          </p>
        </div>

        <div className="col-12 md:col-8">
          <p className="text-uppercase fw-semibold fg-primary mb-2">About Me</p>

          <h1 id="about-heading" className="fs-4xl fw-bold mb-6">
            Product leadership grounded in real-world operations.
          </h1>

          <p className="fs-lg mb-6">
            I build products that drive business results by connecting business
            strategy, operational realities, and technology.
          </p>

          <p>
            At Target, I work at the intersection of product management,
            warehouse operations, and technology. My focus is understanding
            complex problems, identifying the right opportunities, and
            partnering across business and engineering teams to deliver
            solutions that improve how work gets done.
          </p>

          <p>
            My technical fluency helps me work effectively with engineering
            teams and navigate system-level trade-offs. My operational
            background keeps the focus on practical outcomes for the people and
            businesses using the products we build.
          </p>

          <h2 className="h4 fw-bold mt-10 mb-3">How I Got Here</h2>

          <p>
            My career began with a degree in Chemical Engineering from the
            University of Minnesota Duluth, followed by seven years at an
            environmental engineering firm. I later earned a Master of Public
            Health from the University of Minnesota, specializing in Industrial
            Hygiene.
          </p>

          <p>
            I brought that analytical and systems-oriented foundation to Target,
            where I progressed through property management, assets protection
            technology, and warehouse management. That path gave me experience
            with capital investment, enterprise technology, operational
            processes, and ultimately product management.
          </p>

          <p>
            Each role strengthened my ability to connect strategic objectives
            with execution, make data-informed decisions, and lead collaborative
            problem-solving across complex organizations.
          </p>

          <h2 className="h4 fw-bold mt-10 mb-3">My Approach</h2>

          <p className="mb-0">
            I believe strong product leadership starts with understanding the
            problem, not jumping to a solution. I use data to inform decisions,
            make trade-offs explicit, and help teams focus on the outcomes that
            matter most. I value empathy, curiosity, clear priorities, and close
            partnership between business and technology.
          </p>
        </div>
      </div>
    </section>
  );
}
