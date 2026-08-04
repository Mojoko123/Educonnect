import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [message, setMessage] = useState("");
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

  // ENROLL IN COURSE
  const handleEnroll = async () => {
    setMessage("");
    setError("");

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      setEnrolling(true);

      const response = await axios.post(
        `http://localhost:5000/api/courses/${id}/enroll`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage(
        response.data.message || "Successfully enrolled in course!"
      );

    } catch (error) {
      console.error(error);

      setError(
        error.response?.data?.message ||
        "Unable to enroll in course."
      );
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) {
    return <h2>Loading course...</h2>;
  }

  if (error && !course) {
    return <h2>{error}</h2>;
  }

  if (!course) {
    return <h2>Course not found.</h2>;
  }

  return (
    <div className="courses-page">

      <button
        type="button"
        onClick={() => navigate("/courses")}
      >
        ← Back to Courses
      </button>

      <div
        className="course-card"
        style={{ marginTop: "30px" }}
      >

        <h1>{course.title}</h1>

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

        {/* SUCCESS MESSAGE */}
        {message && (
          <p className="success-message">
            {message}
          </p>
        )}

        {/* ERROR MESSAGE */}
        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        {/* ENROLL BUTTON */}
        <button
          type="button"
          onClick={handleEnroll}
          disabled={enrolling}
        >
          {enrolling
            ? "Enrolling..."
            : "Enroll in Course"}
        </button>

      </div>

    </div>
  );
}

export default CourseDetails;