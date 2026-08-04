import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">
      <nav className="navbar">
        <h2>EduConnect</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1>Learn. Connect. Grow.</h1>

          <p>
            EduConnect is a learning platform that connects
            students and instructors in one place.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="btn primary">
              Get Started
            </Link>

            <Link to="/login" className="btn secondary">
              Login
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;