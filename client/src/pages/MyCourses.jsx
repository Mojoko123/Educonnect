import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function MyCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchMyCourses = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:5000/api/users/my-courses",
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

    fetchMyCourses();
  }, []);

  if (loading) {
    return <h2>Loading your courses...</h2>;
  }

  return (
    <div className="courses-page">

      <h1>My Courses</h1>

      <p>Courses you are enrolled in.</p>

      {error && (
        <p className="error-message">
          {error}
        </p>
      )}

      {courses.length === 0 ? (
        <p>You are not enrolled in any courses yet.</p>
      ) : (
        <div className="course-list">

          {courses.map((course) => (

            <div
              className="course-card"
              key={course._id}
            >

              <h2>{course.title}</h2>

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
                <strong>Duration:</strong>{" "}
                {course.duration}
              </p>

              <p>
                <strong>Instructor:</strong>{" "}
                {course.instructor?.name || "Unknown"}
              </p>

              <button
                type="button"
                onClick={() =>
                  navigate(`/learn/${course._id}`)
                }
              >
                Start Learning
              </button>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}

export default MyCourses;