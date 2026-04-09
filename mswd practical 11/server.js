require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const csv = require('csvtojson');

const Student = require('./models/Student');

const app = express();
const PORT = process.env.PORT || 9001; // Specific port requested

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log("Connected to MongoDB via mongoose");
}).catch(err => {
    console.error("MongoDB connection error:", err);
});

// GET route for homepage as specified in Exercise 1.a
app.get('/', (req, res) => {
    res.json({
        product: "MSWD Practical 11 Product",
        customer: "Sayan Customer"
    });
});

// Setup multer for CSV uploads
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Exercise 2: Route to upload CSV and create/update documents
app.post('/api/students/upload', upload.single('file'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'Please upload a CSV file' });
        }

        const csvData = req.file.buffer.toString('utf8');
        const studentArray = await csv().fromString(csvData);

        for (let i = 0; i < studentArray.length; i++) {
            // Check if student with this RollNo already exists
            const existingStudent = await Student.findOne({ RollNo: studentArray[i].RollNo });
            if (existingStudent) {
                 // Update if exists -> though not typical 'create', good practice
                 await Student.updateOne({ RollNo: studentArray[i].RollNo }, studentArray[i]);
            } else {
                 await Student.create(studentArray[i]);
            }
        }

        res.status(200).json({ message: 'CSV data successfully uploaded to Students Collection' });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// CRUD Operations

// 1. Create a student
app.post('/api/students', async (req, res) => {
    try {
        const student = await Student.create(req.body);
        res.status(201).json(student);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 2. Read all students
app.get('/api/students', async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 3. Read single student by RollNo
app.get('/api/students/:rollNo', async (req, res) => {
    try {
        const student = await Student.findOne({ RollNo: req.params.rollNo });
        if (!student) {
            return res.status(404).json({ error: "Student not found" });
        }
        res.status(200).json(student);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 4. Update student
app.put('/api/students/:rollNo', async (req, res) => {
    try {
        const student = await Student.findOneAndUpdate(
            { RollNo: req.params.rollNo },
            req.body,
            { new: true, runValidators: true }
        );
        if (!student) {
            return res.status(404).json({ error: "Student not found" });
        }
        res.status(200).json(student);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 5. Delete student
app.delete('/api/students/:rollNo', async (req, res) => {
    try {
        const student = await Student.findOneAndDelete({ RollNo: req.params.rollNo });
        if (!student) {
            return res.status(404).json({ error: "Student not found" });
        }
        res.status(200).json({ message: "Student deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
