import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function LearnCourse() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [completed, setCompleted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/courses/${id}`
        );

        setCourse(response.data);
      } catch (error) {
        console.error(error);
        setError("Unable to load course.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  const handleComplete = () => {
    setCompleted(true);
  };

  if (loading) {
    return <h2>Loading course...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  if (!course) {
    return <h2>Course not found.</h2>;
  }

  return (
    <div className="courses-page">

      <button
        type="button"
        onClick={() => navigate("/my-courses")}
      >
        ← Back to My Courses
      </button>

      <div
        className="course-card"
        style={{ marginTop: "30px" }}
      >

        <h1>{course.title}</h1>

        <p>
          Welcome to your learning page.
        </p>

        <hr />

        <h2>Course Overview</h2>

        <p>{course.description}</p>

        <p>
          <strong>Category:</strong> {course.category}
        </p>

        <p>
          <strong>Level:</strong> {course.level}
        </p>

        <p>
          <strong>Duration:</strong> {course.duration}
        </p>

        <p>
          <strong>Instructor:</strong>{" "}
          {course.instructor?.name || "Unknown"}
        </p>

        <hr />

        <h2>Course Content</h2>

        <div className="lesson-card">

          <h3>Lesson 1: Introduction</h3>

          <p>
            Welcome to this course. In this lesson,
            you will learn the basic concepts and
            important ideas related to the course.
          </p>

          <p>
            This lesson introduces the main topics
            covered throughout the course.
          </p>

          {!completed ? (
            <button
              type="button"
              onClick={handleComplete}
            >
              Mark Lesson as Complete
            </button>
          ) : (
            <p className="success-message">
              ✓ Lesson completed successfully!
            </p>
          )}

        </div>

        <div style={{ marginTop: "25px" }}>

          <h3>Course Progress</h3>

          <div
            style={{
              background: "#ddd",
              borderRadius: "10px",
              height: "20px",
              overflow: "hidden"
            }}
          >
            <div
              style={{
                width: completed ? "100%" : "0%",
                height: "100%",
                transition: "width 0.5s"
              }}
            />
          </div>

          <p>
            {completed ? "100% completed" : "0% completed"}
          </p>

        </div>

      </div>

    </div>
  );
}

export default LearnCourse;