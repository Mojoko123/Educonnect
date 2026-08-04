const express = require("express");
const protect = require("../middleware/authMiddleware");
const Course = require("../models/Course"); 
const User = require("../models/User");

const router = express.Router();

// Get logged-in user's profile
router.get("/profile", protect, (req, res) => {
  res.json({
    message: "You are authorized!",
    user: req.user
  });
}); 
// Update user profile
router.put("/profile", protect, async (req, res) => {
  try {
    const { name, bio } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    if (name) {
      user.name = name;
    }

    if (bio !== undefined) {
      user.bio = bio;
    }

    await user.save();

    res.json({
      message: "Profile updated successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        bio: user.bio
      }
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error"
    });
  }
});

// Get courses enrolled by the logged-in student
router.get("/my-courses", protect, async (req, res) => {
  try {
    const courses = await Course.find({
      students: req.user.id
    })
      .populate("instructor", "name email")
      .sort({ createdAt: -1 });

    res.json(courses);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error"
    });
  }
});

module.exports = router;