const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true, min: 1 },
  class: { type: String, required: true },
  marks: { type: Number, required: true, min: 0 }
});

module.exports = mongoose.model('Student', studentSchema);