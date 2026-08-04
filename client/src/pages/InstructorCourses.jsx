import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function InstructorCourses() {
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingCourse, setEditingCourse] = useState(null);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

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

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleDelete = async (courseId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(
        `http://localhost:5000/api/courses/${courseId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage("Course deleted successfully.");

      fetchCourses();

    } catch (error) {
      console.error(error);

      setError(
        error.response?.data?.message ||
        "Unable to delete course."
      );
    }
  };

  const handleEdit = (course) => {
    setEditingCourse({
      ...course
    });

    setMessage("");
    setError("");
  };

  const handleEditChange = (e) => {
    setEditingCourse({
      ...editingCourse,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:5000/api/courses/${editingCourse._id}`,
        {
          title: editingCourse.title,
          description: editingCourse.description,
          category: editingCourse.category,
          level: editingCourse.level,
          duration: editingCourse.duration
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage("Course updated successfully.");

      setEditingCourse(null);

      fetchCourses();

    } catch (error) {
      console.error(error);

      setError(
        error.response?.data?.message ||
        "Unable to update course."
      );
    }
  };

  if (loading) {
    return <h2>Loading your courses...</h2>;
  }

  return (
    <div className="courses-page">

      <button
        type="button"
        onClick={() => navigate("/instructor/dashboard")}
      >
        ← Back to Dashboard
      </button>

      <h1>My Courses</h1>

      <p>
        Manage the courses you have created.
      </p>

      {message && (
        <p className="success-message">
          {message}
        </p>
      )}

      {error && (
        <p className="error-message">
          {error}
        </p>
      )}

      {editingCourse && (
        <div className="course-card">

          <h2>Edit Course</h2>

          <form onSubmit={handleUpdate}>

            <div className="form-group">
              <label>Course Title</label>

              <input
                type="text"
                name="title"
                value={editingCourse.title}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Description</label>

              <textarea
                name="description"
                value={editingCourse.description}
                onChange={handleEditChange}
                rows="5"
                required
              />
            </div>

            <div className="form-group">
              <label>Category</label>

              <input
                type="text"
                name="category"
                value={editingCourse.category}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Level</label>

              <select
                name="level"
                value={editingCourse.level}
                onChange={handleEditChange}
              >
                <option value="Beginner">
                  Beginner
                </option>

                <option value="Intermediate">
                  Intermediate
                </option>

                <option value="Advanced">
                  Advanced
                </option>
              </select>
            </div>

            <div className="form-group">
              <label>Duration</label>

              <input
                type="text"
                name="duration"
                value={editingCourse.duration}
                onChange={handleEditChange}
              />
            </div>

            <button type="submit">
              Save Changes
            </button>

            <button
              type="button"
              onClick={() => setEditingCourse(null)}
            >
              Cancel
            </button>

          </form>

        </div>
      )}

      <div className="course-list">

        {courses.length === 0 ? (
          <p>
            You have not created any courses yet.
          </p>
        ) : (
          courses.map((course) => (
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
                <strong>Students:</strong>{" "}
                {course.students?.length || 0}
              </p>

              <button
                type="button"
                onClick={() => handleEdit(course)}
              >
                Edit Course
              </button>

              <button
                type="button"
                onClick={() => handleDelete(course._id)}
              >
                Delete Course
              </button>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default InstructorCourses;