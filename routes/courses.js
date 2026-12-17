const express = require('express');

const router = express.Router();

const courses = [
  { id: 1, name: 'Frontend', description: 'HTML, CSS, JS, React' },
  { id: 2, name: 'Backend', description: 'Node.js, Express, MongoDB' }
];

router.get('/', (req, res) => {
  res.send(`Courses: ${courses.map(c => c.name).join(', ')}`);
});

router.get('/:id', (req, res) => {
  const course = courses.find(c => c.id === Number(req.params.id));
  if (!course) return res.status(404).send('Course not found');
  res.send(`Course: ${course.name}, Description: ${course.description}`);
});

module.exports = router;
