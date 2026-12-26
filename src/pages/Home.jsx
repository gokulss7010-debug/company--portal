
import { Link } from "react-router-dom";
import "./Pages.css";

function Home() {
  return (
    <section className="page-wrapper">
      <p className="page-tag">WELCOME TO NEXORA</p>

      <h1 className="page-title">
        Build Your Future <br />
        With <span>Innovation</span>
      </h1>

      <p className="page-description">
        Welcome to Nexora, where technology meets creativity.
        We deliver modern digital solutions to help businesses
        grow, innovate and achieve success.
      </p>

      <div>
        <Link to="/services" className="page-button">
          Explore Our Services →
        </Link>
      </div>

      <div className="glass-grid">
        <div className="glass-box">
          <h2>Innovation</h2>
          <p>Creating smart ideas with modern technology.</p>
        </div>

        <div className="glass-box">
          <h2>Technology</h2>
          <p>Building powerful and reliable digital solutions.</p>
        </div>

        <div className="glass-box">
          <h2>Excellence</h2>
          <p>Delivering quality in every project we create.</p>
        </div>
      </div>
    </section>
  );
}

export default Home;
