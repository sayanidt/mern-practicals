const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Media = require('./models/Media');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==========================================
// Exercise 1: File Operations in public/
// ==========================================
app.get('/ex1/run', (req, res) => {
    const publicPath = path.join(__dirname, 'public');
    const filePath = path.join(publicPath, 'test-file.txt');
    
    let results = [];

    try {
        // 1. Create a .txt file and write data into it
        const initialData = 'This is the initial text data.\n';
        fs.writeFileSync(filePath, initialData);
        results.push('File created and data written.');

        // 2. Read data from the file
        const readData1 = fs.readFileSync(filePath, 'utf8');
        results.push(`Data read from file: ${readData1.trim()}`);

        // 3. Append some new texts in the file
        const appendData = 'This is the appended text data.\n';
        fs.appendFileSync(filePath, appendData);
        results.push('Data appended to file.');

        // 4. Read the file again to verify append
        const readData2 = fs.readFileSync(filePath, 'utf8');
        results.push(`Data read after append: \n${readData2.trim()}`);

        // 5. Delete the file
        fs.unlinkSync(filePath);
        results.push('File deleted successfully.');

        res.json({
            message: 'Exercise 1 completed successfully',
            steps: results
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message, steps: results });
    }
});


// ==========================================
// Exercise 2: Mongoose + Multer File Upload
// ==========================================

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/mswd_prac_14')
    .then(() => console.log('Connected to MongoDB for Exercise 2'))
    .catch((err) => console.error('MongoDB connection error:', err));

// Configure Multer storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, 'uploads'));
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + '-' + file.originalname);
    }
});

// Create upload middleware instance
const upload = multer({ 
    storage: storage,
    limits: { fileSize: 50 * 1024 * 1024 }, // 50 MB max limit for videos
    fileFilter: (req, file, cb) => {
        const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'video/mp4', 'video/avi', 'video/mkv'];
        if (allowedTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error('Invalid file type. Only images and videos are allowed.'));
        }
    }
});

// Endpoint to handle file upload and save to MongoDB
app.post('/upload', upload.single('mediaFile'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const isVideo = req.file.mimetype.startsWith('video/');
        const fileType = isVideo ? 'video' : 'image';

        const newMedia = new Media({
            title: req.body.title || 'Untitled Media',
            description: req.body.description || '',
            filename: req.file.filename,
            fileType: fileType,
            path: req.file.path,
            size: req.file.size
        });

        await newMedia.save();

        res.status(201).json({
            message: 'File uploaded and metadata saved to database successfully',
            media: newMedia
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
