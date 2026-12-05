
import { Link } from 'react-router-dom';

function Program() {

  const programs = [
    {
      icon: 'bi-code-slash',
      title: 'Web Development',
      description: 'Build modern and responsive websites using the latest technologies.',
      number: '01'
    },
    {
      icon: 'bi-robot',
      title: 'Artificial Intelligence',
      description: 'Explore intelligent systems and the future of machine learning.',
      number: '02'
    },
    {
      icon: 'bi-phone',
      title: 'Mobile Development',
      description: 'Create powerful applications for mobile devices.',
      number: '03'
    },
    {
      icon: 'bi-database',
      title: 'Database Systems',
      description: 'Learn how to organize, manage and analyze digital information.',
      number: '04'
    },
    {
      icon: 'bi-shield-lock',
      title: 'Cyber Security',
      description: 'Understand digital protection and information security.',
      number: '05'
    },
    {
      icon: 'bi-palette',
      title: 'UI / UX Design',
      description: 'Design beautiful and user-friendly digital experiences.',
      number: '06'
    }
  ];

  return (
    <section className="content-section">

      <div className="container">

        <div className="section-heading">
          <span className="hero-label">LEARN & GROW</span>

          <h1>Our <span>Programs</span></h1>

          <p>
            Discover your potential through our
            professional technology programs.
          </p>
        </div>

        <div className="row g-4">

          {programs.map((program) => (

            <div className="col-md-6 col-lg-4" key={program.number}>

              <div className="program-card">

                <div className="program-top">
                  <span>{program.number}</span>

                  <div className="program-icon">
                    <i className={`bi ${program.icon}`}></i>
                  </div>
                </div>

                <h3>{program.title}</h3>

                <p>{program.description}</p>

                <div className="program-footer">
                  <span>Explore Program</span>
                  <i className="bi bi-arrow-up-right"></i>
                </div>

              </div>

            </div>

          ))}

        </div>

        <div className="program-bottom">
          <h2>Ready To Start Your Journey?</h2>
          <p>Choose your path and start building your future.</p>

          <Link to="/" className="primary-btn">
            Back To Home
            <i className="bi bi-arrow-right"></i>
          </Link>
        </div>

      </div>

    </section>
  );
}

export default Program;
