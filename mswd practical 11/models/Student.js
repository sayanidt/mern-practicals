const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    Name: {
        type: String,
        required: true
    },
    RollNo: {
        type: String,
        required: true,
        unique: true
    },
    Dept: {
        type: String
    },
    CGPA: {
        type: Number
    }
}, { timestamps: true });

const Student = mongoose.model('Student', studentSchema);

module.exports = Student;
