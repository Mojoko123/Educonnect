const express = require("express");
const Course = require("../models/Course");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// ==========================================
// CREATE COURSE
// ==========================================
router.post("/", protect, async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      level,
      duration
    } = req.body;

    if (!title || !description || !category) {
      return res.status(400).json({
        message: "Please provide title, description and category"
      });
    }

    const course = await Course.create({
      title,
      description,
      category,
      level,
      duration,
      instructor: req.user.id
    });

    res.status(201).json({
      message: "Course created successfully",
      course
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error"
    });
  }
});


// ==========================================
// GET ALL COURSES
// ==========================================
router.get("/", async (req, res) => {
  try {
    const courses = await Course.find()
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


// ==========================================
// GET INSTRUCTOR'S COURSES
// ==========================================
router.get("/instructor/my-courses", protect, async (req, res) => {
  try {
    const courses = await Course.find({
      instructor: req.user.id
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


// ==========================================
// GET ONE COURSE
// ==========================================
router.get("/:id", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate("instructor", "name email");

    if (!course) {
      return res.status(404).json({
        message: "Course not found"
      });
    }

    res.json(course);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error"
    });
  }
});


// ==========================================
// UPDATE COURSE
// ==========================================
router.put("/:id", protect, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        message: "Course not found"
      });
    }

    // Only the instructor who created the course
    // can edit it
    if (course.instructor.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You can only edit your own courses"
      });
    }

    const {
      title,
      description,
      category,
      level,
      duration
    } = req.body;

    course.title = title || course.title;
    course.description = description || course.description;
    course.category = category || course.category;
    course.level = level || course.level;
    course.duration = duration || course.duration;

    await course.save();

    res.json({
      message: "Course updated successfully",
      course
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error"
    });
  }
});


// ==========================================
// DELETE COURSE
// ==========================================
router.delete("/:id", protect, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        message: "Course not found"
      });
    }

    // Only the instructor who created the course
    // can delete it
    if (course.instructor.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You can only delete your own courses"
      });
    }

    await Course.findByIdAndDelete(req.params.id);

    res.json({
      message: "Course deleted successfully"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error"
    });
  }
});


// ==========================================
// ENROLL IN COURSE
// ==========================================
router.post("/:id/enroll", protect, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        message: "Course not found"
      });
    }

    if (course.students.includes(req.user.id)) {
      return res.status(400).json({
        message: "You are already enrolled in this course"
      });
    }

    course.students.push(req.user.id);

    await course.save();

    res.json({
      message: "Successfully enrolled in course",
      course
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error"
    });
  }
});


module.exports = router;