import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    // If the user is not logged in, go back to login
    if (!token || !savedUser) {
      navigate("/login");
      return;
    }

    setUser(JSON.parse(savedUser));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  if (!user) {
    return <p>Loading...</p>;
  }

  return (
    <div className="dashboard">

      <header className="dashboard-header">
        <div>
          <h1>EduConnect</h1>
          <p>Student Dashboard</p>
        </div>

        <button onClick={handleLogout}>
          Logout
        </button>
      </header>

      <main className="dashboard-content">

        <section className="welcome-card">
          <h2>
            Welcome, {user.name}! 👋
          </h2>

          <p>
            You are logged in as a {user.role}.
          </p>
        </section>

        <section className="dashboard-cards">

          {/* My Courses */}
          <div className="dashboard-card">
            <h3>📚 My Courses</h3>

            <p>
              View the courses you are enrolled in.
            </p>

            <button onClick={() => navigate("/my-courses")}>
              View Courses
            </button>
          </div>

          {/* Browse Courses */}
          <div className="dashboard-card">
            <h3>🔍 Browse Courses</h3>

            <p>
              Discover new courses and learning opportunities.
            </p>

            <button onClick={() => navigate("/courses")}>
              Browse Courses
            </button>
          </div>

          {/* My Profile */}
          <div className="dashboard-card">
            <h3>👤 My Profile</h3>

            <p>
              View and update your profile information.
            </p>

            <button onClick={() => navigate("/profile")}>
              View Profile
            </button>
          </div>

        </section>

      </main>

    </div>
  );
}

export default Dashboard;