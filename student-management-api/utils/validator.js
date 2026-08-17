// Utility functions for validating student data

// Validate individual student fields
function validateStudent(student, isUpdate = false) {
  const errors = [];
  if (!isUpdate || student.name !== undefined) {
    if (!student.name || typeof student.name !== 'string') {
      errors.push('Name is required and must be a string.');
    }
  }
  if (!isUpdate || student.age !== undefined) {
    if (
      student.age === undefined ||
      typeof student.age !== 'number' ||
      student.age <= 0
    ) {
      errors.push('Age is required and must be a positive number.');
    }
  }
  if (!isUpdate || student.class !== undefined) {
    if (!student.class || typeof student.class !== 'string') {
      errors.push('Class is required and must be a string.');
    }
  }
  if (!isUpdate || student.marks !== undefined) {
    if (
      student.marks === undefined ||
      typeof student.marks !== 'number' ||
      student.marks < 0
    ) {
      errors.push('Marks are required and must be a non-negative number.');
    }
  }
  return errors;
}

// Validate for POST (add student)
function validateAddStudent(body) {
  return validateStudent(body, false);
}

// Validate for PUT (update student)
function validateUpdateStudent(body) {
  return validateStudent(body, true);
}

module.exports = {
  validateAddStudent,
  validateUpdateStudent,
};