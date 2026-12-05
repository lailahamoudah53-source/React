
import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg custom-navbar">
      <div className="container">

        <NavLink className="navbar-brand brand-logo" to="/">
          <span className="brand-icon">
            <i className="bi bi-cpu-fill"></i>
          </span>
          NEXORA
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">

          <div className="navbar-nav ms-auto">

            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? 'nav-link active-link' : 'nav-link'
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? 'nav-link active-link' : 'nav-link'
              }
            >
              About
            </NavLink>

            <NavLink
              to="/program"
              className={({ isActive }) =>
                isActive ? 'nav-link active-link' : 'nav-link'
              }
            >
              Programs
            </NavLink>

          </div>

          <NavLink to="/program" className="nav-cta">
            Explore More <i className="bi bi-arrow-up-right"></i>
          </NavLink>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
