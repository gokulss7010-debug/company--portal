
import "./Pages.css";

function Services() {
  return (
    <section className="page-wrapper">
      <p className="page-tag">WHAT WE DO</p>

      <h1 className="page-title">
        Our <span>Services</span>
      </h1>

      <p className="page-description">
        We provide modern technology services to help
        businesses build, improve and grow their digital presence.
      </p>

      <div className="glass-grid">
        <div className="glass-box">
          <div className="service-icon">💻</div>
          <h2>Web Development</h2>
          <p>
            Responsive and modern websites using
            the latest web technologies.
          </p>
        </div>

        <div className="glass-box">
          <div className="service-icon">📱</div>
          <h2>App Development</h2>
          <p>
            User-friendly applications designed
            for modern digital needs.
          </p>
        </div>

        <div className="glass-box">
          <div className="service-icon">🤖</div>
          <h2>AI Solutions</h2>
          <p>
            Smart AI-powered solutions to improve
            productivity and efficiency.
          </p>
        </div>

        <div className="glass-box">
          <div className="service-icon">🎨</div>
          <h2>UI/UX Design</h2>
          <p>
            Attractive and simple user interfaces
            with excellent user experiences.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Services;
