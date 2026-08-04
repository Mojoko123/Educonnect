import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function InstructorDashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    if (!token || !savedUser) {
      navigate("/login");
      return;
    }

    const loggedInUser = JSON.parse(savedUser);

    // Make sure this is an instructor
    if (loggedInUser.role !== "instructor") {
      navigate("/dashboard");
      return;
    }

    setUser(loggedInUser);

    const fetchCourses = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/courses/instructor/my-courses",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setCourses(response.data);
      } catch (error) {
        console.error(error);
        setError("Unable to load your courses.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  if (!user || loading) {
    return <h2>Loading instructor dashboard...</h2>;
  }

  return (
    <div className="dashboard">

      <header className="dashboard-header">
        <div>
          <h1>EduConnect</h1>
          <p>Instructor Dashboard</p>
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
            Manage your courses and students from here.
          </p>
        </section>

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        <section className="dashboard-cards">

          <div className="dashboard-card">
            <h3>➕ Create Course</h3>

            <p>
              Create a new course for students.
            </p>

            <button
              onClick={() => navigate("/instructor/create-course")}
            >
              Create Course
            </button>
          </div>

          <div className="dashboard-card">
            <h3>📚 My Courses</h3>

            <p>
              You currently have {courses.length} course
              {courses.length !== 1 ? "s" : ""}.
            </p>

            <button
              onClick={() => navigate("/instructor/courses")}
            >
              Manage Courses
            </button>
          </div>

          <div className="dashboard-card">
            <h3>👤 My Profile</h3>

            <p>
              View and update your instructor profile.
            </p>

            <button
              onClick={() => navigate("/profile")}
            >
              View Profile
            </button>
          </div>

        </section>

        <section className="course-list-section">

          <h2>Your Recent Courses</h2>

          {courses.length === 0 ? (
            <p>
              You have not created any courses yet.
            </p>
          ) : (
            <div className="course-list">

              {courses.map((course) => (
                <div
                  className="course-card"
                  key={course._id}
                >
                  <h3>{course.title}</h3>

                  <p>{course.description}</p>

                  <p>
                    <strong>Category:</strong>{" "}
                    {course.category}
                  </p>

                  <p>
                    <strong>Level:</strong>{" "}
                    {course.level}
                  </p>

                  <p>
                    <strong>Students enrolled:</strong>{" "}
                    {course.students?.length || 0}
                  </p>
                </div>
              ))}

            </div>
          )}

        </section>

      </main>

    </div>
  );
}

export default InstructorDashboard;