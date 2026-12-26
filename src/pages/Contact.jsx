
import "./Pages.css";

function Contact() {
  return (
    <section className="page-wrapper">
      <p className="page-tag">LET'S CONNECT</p>

      <h1 className="page-title">
        Get In <span>Touch</span>
      </h1>

      <p className="page-description">
        Have a project or an idea in mind?
        We would love to hear from you.
        Send us a message and let's work together.
      </p>

      <form
        className="contact-form"
        onSubmit={(e) => {
          e.preventDefault();
          alert("Thank you! Your message has been received.");
          e.target.reset();
        }}
      >
        <input
          type="text"
          placeholder="Your Name"
          required
        />

        <input
          type="email"
          placeholder="Your Email"
          required
        />

        <input
          type="text"
          placeholder="Subject"
          required
        />

        <textarea
          placeholder="Write your message..."
          required
        />

        <button type="submit" className="page-button">
          Send Message →
        </button>
      </form>

      <div className="contact-info">
        <span>📧 info@nexora.com</span>
        <span>📍 Bangalore, India</span>
      </div>
    </section>
  );
}

export default Contact;
