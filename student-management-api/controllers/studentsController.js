const Student = require('../models/student');
const { validateAddStudent, validateUpdateStudent } = require('../utils/validator');

// List all students
exports.listStudents = async (req, res, next) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    next(err);
  }
};

// Add a new student
exports.addStudent = async (req, res, next) => {
  try {
    const errors = validateAddStudent(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ errors });
    }
    const { name, age, class: studentClass, marks } = req.body;
    const student = new Student({ name, age, class: studentClass, marks });
    await student.save();
    res.status(201).json(student);
  } catch (err) {
    next(err);
  }
};

// Get student by ID
exports.getStudentById = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json(student);
  } catch (err) {
    next(err);
  }
};

// Update student by ID
exports.updateStudent = async (req, res, next) => {
  try {
    const errors = validateUpdateStudent(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ errors });
    }
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedStudent) return res.status(404).json({ error: 'Student not found' });
    res.json(updatedStudent);
  } catch (err) {
    next(err);
  }
};

// Delete student by ID
exports.deleteStudent = async (req, res, next) => {
  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id);
    if (!deletedStudent) return res.status(404).json({ error: 'Student not found' });
    res.json({ message: 'Student deleted', student: deletedStudent });
  } catch (err) {
    next(err);
  }
};