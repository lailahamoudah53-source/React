
function Home() {
  return (
    <section className="hero-section">

      <div className="container">
        <div className="row align-items-center min-vh-75">

          <div className="col-lg-7">

            <span className="hero-label">
              <i className="bi bi-stars"></i>
              INNOVATION STARTS HERE
            </span>

            <h1 className="hero-title">
              Explore The Future
              <span> With Technology.</span>
            </h1>

            <p className="hero-description">
              Discover a world of innovation, creativity, and
              endless possibilities. Build your skills and
              shape the future with our modern technology programs.
            </p>

            <div className="hero-buttons">

              <a href="/program" className="primary-btn">
                Explore Programs
                <i className="bi bi-arrow-right"></i>
              </a>

              <a href="/about" className="secondary-btn">
                Discover More
              </a>

            </div>

            <div className="hero-stats">

              <div>
                <h3>25+</h3>
                <p>Programs</p>
              </div>

              <div>
                <h3>10K+</h3>
                <p>Students</p>
              </div>

              <div>
                <h3>95%</h3>
                <p>Success Rate</p>
              </div>

            </div>

          </div>

          <div className="col-lg-5">

            <div className="hero-visual">

              <div className="glow-circle"></div>

              <div className="main-icon">
                <i className="bi bi-cpu"></i>
              </div>

              <div className="floating-card card-one">
                <i className="bi bi-code-slash"></i>
                <span>Programming</span>
              </div>

              <div className="floating-card card-two">
                <i className="bi bi-robot"></i>
                <span>Artificial Intelligence</span>
              </div>

              <div className="floating-card card-three">
                <i className="bi bi-lightbulb"></i>
                <span>Innovation</span>
              </div>

            </div>

          </div>

        </div>
      </div>

    </section>
  );
}

export default Home;
