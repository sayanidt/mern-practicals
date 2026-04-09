require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Student = require('./models/Student');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log("Connected to MongoDB via mongoose");
}).catch(err => {
    console.error("MongoDB connection error:", err);
});

// Seed data route (optional, to easily add base data for the lab)
app.post('/api/seed', async (req, res) => {
    try {
        const students = [
            { name: "Sayan", details: "MSWD User Details", age: 21, grade: "A" },
            { name: "Alice", details: "Student Details", age: 22, grade: "B" },
            { name: "Bob", details: "Student Details", age: 20, grade: "A" },
            { name: "Charlie", details: "Student Details", age: 23, grade: "C" }
        ];
        await Student.deleteMany({});
        await Student.insertMany(students);
        res.status(200).json({ message: "Seed data inserted!" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all students (with sort and filter)
app.get('/api/students', async (req, res) => {
    try {
        let query = {};
        
        // Example filter: ?grade=A
        if (req.query.grade) {
            query.grade = req.query.grade;
        }

        // Example sort: ?sortBy=age&order=asc
        let sortOption = {};
        if (req.query.sortBy) {
            const order = req.query.order === 'desc' ? -1 : 1;
            sortOption[req.query.sortBy] = order;
        }

        const students = await Student.find(query).sort(sortOption);
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
