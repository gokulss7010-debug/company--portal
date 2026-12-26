
import "./Pages.css";

function About() {
  return (
    <section className="page-wrapper">
      <p className="page-tag">GET TO KNOW US</p>

      <h1 className="page-title">
        About <span>Nexora</span>
      </h1>

      <p className="page-description">
        Nexora is a modern technology-driven company focused
        on creating innovative digital experiences.
        Our goal is to transform ideas into meaningful
        technology solutions.
      </p>

      <div className="glass-grid">
        <div className="glass-box">
          <div className="service-icon">🎯</div>
          <h2>Our Mission</h2>
          <p>
            To provide innovative, reliable and creative
            technology solutions that help businesses succeed.
          </p>
        </div>

        <div className="glass-box">
          <div className="service-icon">🚀</div>
          <h2>Our Vision</h2>
          <p>
            To become a trusted technology partner and
            create a smarter digital future.
          </p>
        </div>

        <div className="glass-box">
          <div className="service-icon">💡</div>
          <h2>Our Values</h2>
          <p>
            Creativity, teamwork, quality and continuous
            improvement are our core values.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
