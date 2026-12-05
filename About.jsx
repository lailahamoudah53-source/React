
import { Link } from 'react-router-dom';

function About() {
  return (
    <section className="content-section">
      <div className="container">

        <div className="section-heading">
          <span className="hero-label">WHO WE ARE</span>
          <h1>About <span>NEXORA</span></h1>
          <p>
            Empowering people through knowledge,
            technology and innovation.
          </p>
        </div>

        <div className="row align-items-center g-5">

          <div className="col-lg-6">
            <div className="about-visual">
              <div className="about-icon">
                <i className="bi bi-buildings"></i>
              </div>
              <h2>Think Beyond Limits.</h2>
              <p>Learn Today. Lead Tomorrow.</p>
            </div>
          </div>

          <div className="col-lg-6">

            <span className="small-heading">OUR STORY</span>

            <h2 className="content-title">
              Building A Smarter Digital Future
            </h2>

            <p className="content-description">
              NEXORA is a modern technology learning platform
              dedicated to developing digital skills and
              inspiring creative minds.
            </p>

            <div className="feature-item">
              <i className="bi bi-check-circle-fill"></i>
              <div>
                <h5>Our Mission</h5>
                <p>Making technology education accessible to everyone.</p>
              </div>
            </div>

            <div className="feature-item">
              <i className="bi bi-check-circle-fill"></i>
              <div>
                <h5>Our Vision</h5>
                <p>Creating a generation ready for tomorrow's challenges.</p>
              </div>
            </div>

            <Link to="/program" className="primary-btn">
              Discover Our Programs
              <i className="bi bi-arrow-right"></i>
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;
