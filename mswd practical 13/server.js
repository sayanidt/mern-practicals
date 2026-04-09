require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const User = require('./models/User');

const app = express();
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Database connected successfully'))
  .catch(err => console.error('Database connection error:', err));

// Exercise 1: Registration functionality
app.post('/register', async (req, res) => {
  try {
    const { userID, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ userID });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create a new user
    const newUser = new User({
      userID,
      password: hashedPassword
    });

    // Create the token using jsonwebtoken.sign()
    const token = jwt.sign(
      { userID: newUser.userID, _id: newUser._id },
      process.env.JWT_SECRET,
      { expiresIn: '10m' } // Changed to 10 minutes for Exercise 1
    );

    // Save token to user model
    newUser.token = token;

    // Save user to database
    await newUser.save();

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        userID: newUser.userID,
        token: newUser.token
      }
    });
  } catch (error) {
    console.error('Error in registration:', error);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// Exercise 2: Login functionality
app.post('/login', async (req, res) => {
  try {
    const { userID, password } = req.body;

    // Verify userID from the database
    const user = await User.findOne({ userID });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials (User not found)' });
    }

    // Verify password from the database
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials (Wrong password)' });
    }

    // Create a signed JWT token
    const token = jwt.sign(
      { userID: user.userID, _id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '10m' } // Changed to 10 minutes for Exercise 1
    );

    // Update user token in database
    user.token = token;
    await user.save();

    res.status(200).json({
      message: 'Login successful',
      token
    });
  } catch (error) {
    console.error('Error in login:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
});

// Exercise 2: Token verification middleware
const verifyToken = (req, res, next) => {
  const token = req.header('Authorization');
  if (!token) {
    return res.status(401).json({ message: 'Access denied. No token provided.' });
  }

  try {
    // Determine if token is passed with 'Bearer ' prefix
    const actualToken = token.startsWith('Bearer ') ? token.slice(7, token.length) : token;
    
    // Verify the token
    const verified = jwt.verify(actualToken, process.env.JWT_SECRET);
    req.user = verified;
    next(); // Proceed to the next middleware or route handler
  } catch (err) {
    // Specifically handle expired tokens
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token has expired. Please re-authenticate.' });
    }
    return res.status(400).json({ message: 'Invalid token.' });
  }
};

// Basic protected route to demonstrate Exercise 2
app.get('/protected', verifyToken, (req, res) => {
  res.status(200).json({
    message: 'You have accessed protected data!',
    user: req.user
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
