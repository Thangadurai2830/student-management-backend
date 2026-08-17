const express = require('express');
const router = express.Router();
const studentsController = require('../controllers/studentsController');

// GET /students - List all students
router.get('/', studentsController.listStudents);

// POST /students - Add a new student
router.post('/', studentsController.addStudent);

// GET /students/:id - Get student by ID
router.get('/:id', studentsController.getStudentById);

// PUT /students/:id - Update student by ID
router.put('/:id', studentsController.updateStudent);

// DELETE /students/:id - Delete student by ID
router.delete('/:id', studentsController.deleteStudent);

module.exports = router;