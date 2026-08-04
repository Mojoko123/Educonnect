import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/courses"
        );

        setCourses(response.data);
      } catch (error) {
        console.error(error);
        setError("Unable to load courses.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const handleViewCourse = (courseId) => {
    console.log("Opening course:", courseId);

    navigate(`/courses/${courseId}`);
  };

  if (loading) {
    return <p>Loading courses...</p>;
  }

  return (
    <div className="courses-page">

      <h1>Available Courses</h1>

      <p>
        Explore courses available on EduConnect.
      </p>

      {error && (
        <p className="error-message">
          {error}
        </p>
      )}

      {courses.length === 0 ? (
        <p>No courses available yet.</p>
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
  onClick={() => alert("BUTTON WORKS")}
>
  View Course
</button>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}

export default Courses;