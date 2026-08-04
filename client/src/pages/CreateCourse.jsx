import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function CreateCourse() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    level: "Beginner",
    duration: ""
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/courses",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage("Course created successfully!");

      setFormData({
        title: "",
        description: "",
        category: "",
        level: "Beginner",
        duration: ""
      });

    } catch (error) {
      console.error(error);

      setError(
        error.response?.data?.message ||
        "Unable to create course."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        <button
          type="button"
          onClick={() => navigate("/instructor/dashboard")}
        >
          ← Back to Dashboard
        </button>

        <h1>Create Course</h1>

        <p>
          Create a new course for your students.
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

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Course Title</label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter course title"
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your course"
              rows="5"
              required
            />
          </div>

          <div className="form-group">
            <label>Category</label>

            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="e.g. Web Development"
              required
            />
          </div>

          <div className="form-group">
            <label>Level</label>

            <select
              name="level"
              value={formData.level}
              onChange={handleChange}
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
              value={formData.duration}
              onChange={handleChange}
              placeholder="e.g. 8 weeks"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating..." : "Create Course"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default CreateCourse;