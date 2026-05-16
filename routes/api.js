const express = require('express');
const router = express.Router();
const courses = require('../data/courses');

// GET all courses (summary)
router.get('/courses', (req, res) => {
  const summary = courses.map(({ id, title, description, icon, color, gradient, lessonCount, duration, students, rating, tags }) => ({
    id, title, description, icon, color, gradient, lessonCount, duration, students, rating, tags
  }));
  res.json({ success: true, data: summary, total: summary.length });
});

// GET single course by ID
router.get('/courses/:id', (req, res) => {
  const course = courses.find(c => c.id === req.params.id);
  if (!course) {
    return res.status(404).json({ success: false, message: 'Course not found' });
  }
  res.json({ success: true, data: course });
});

// GET lessons filtered by level
router.get('/courses/:id/lessons', (req, res) => {
  const course = courses.find(c => c.id === req.params.id);
  if (!course) {
    return res.status(404).json({ success: false, message: 'Course not found' });
  }
  const { level } = req.query;
  const lessons = level
    ? course.curriculum.filter(s => s.level === level)
    : course.curriculum;
  res.json({ success: true, data: lessons });
});

// GET site stats
router.get('/stats', (req, res) => {
  const totalLessons = courses.reduce((acc, c) => acc + c.lessonCount, 0);
  res.json({
    success: true,
    data: {
      totalStudents: '25,000+',
      totalCourses: courses.length,
      totalLessons,
      avgRating: 4.9,
      countries: 120
    }
  });
});

module.exports = router;
