import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          navigate("/login");
          return;
        }

        const response = await axios.get(
          "http://localhost:5000/api/users/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const profile = response.data.user;

        setUser(profile);
        setName(profile.name || "");
        setBio(profile.bio || "");

      } catch (error) {
        console.error(error);
        setError("Unable to load profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    try {
      const token = localStorage.getItem("token");

      const response = await axios.put(
        "http://localhost:5000/api/users/profile",
        {
          name,
          bio
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setUser(response.data.user);

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      setMessage("Profile updated successfully!");

    } catch (error) {
      console.error(error);

      setError(
        error.response?.data?.message ||
        "Unable to update profile."
      );
    }
  };

  if (loading) {
    return <p>Loading profile...</p>;
  }

  if (!user) {
    return <p>No profile information available.</p>;
  }

  return (
    <div className="profile-page">

      <h1>My Profile</h1>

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

      <form onSubmit={handleSubmit} className="profile-card">

        <div className="form-group">
          <label>Name</label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>

          <input
            type="email"
            value={user.email}
            readOnly
          />
        </div>

        <div className="form-group">
          <label>Role</label>

          <input
            type="text"
            value={user.role}
            readOnly
          />
        </div>

        <div className="form-group">
          <label>Bio</label>

          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell us a little about yourself"
            rows="4"
          />
        </div>

        <button type="submit">
          Update Profile
        </button>

        <button
          type="button"
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </button>

      </form>

    </div>
  );
}

export default Profile;