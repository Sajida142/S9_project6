import { Link } from "react-router-dom";
import "../components/contact.css";
import logo from "../assets/logo1.jpg";

function Contact() {
  return (
    <>
      

      <main className="container">
        <section className="hero card" aria-labelledby="hero-title">
          <figure className="portrait">
            <img src={logo} alt="Portrait of Shaik Sajida" />
          </figure>

          <div className="hero-content">
            <h1 id="hero-title">Shaik Sajida</h1>
            <p className="role">Front-End Developer • UI Engineer</p>

            <p className="tagline">
              I craft clean, accessible interfaces and design systems.
              Passionate about performance, animations, and delightful UX.
            </p>

            <div className="cta">
              <a className="btn primary" href="/sajida_CV.pdf" download>
                Download CV
              </a>

              <Link className="btn ghost" to="/">
                Back to Home
              </Link>
            </div>

            <ul className="meta-list">
              <li><strong>Location:</strong> Guntur, India</li>
              <li>
                <strong>Email:</strong>{" "}
                <a href="mailto:sajishaik97@gmail.com">
                  sajishaik97@gmail.com
                </a>
              </li>
              <li>
                <strong>Open to:</strong> Front-end roles, UI engineering, design systems
              </li>
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}

export default Contact;
