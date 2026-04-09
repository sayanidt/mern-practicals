const mongoose = require('mongoose');
const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

// 1. Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/travel_agency')
    .then(() => console.log('Connected to MongoDB successfully'))
    .catch((err) => console.error('Failed to connect to MongoDB', err));

// 2. Define Schemas

// Customer Schema
const customerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    mobile: { type: String, required: true },
    email: { type: String, required: true },
    journeyDetails: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Booking'
    }]
});

// Booking Schema
const bookingSchema = new mongoose.Schema({
    tourDetails: { type: String, required: true },
    customerName: { type: String, required: true },
    bookingStatus: { type: String, default: 'Pending' }
});

// Payment Schema
const paymentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    bookings: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Booking'
    }]
});

// 3. Create Models
const Customer = mongoose.model('Customer', customerSchema);
const Booking = mongoose.model('Booking', bookingSchema);
const Payment = mongoose.model('Payment', paymentSchema);

// Basic Route
app.get('/', (req, res) => {
    res.send('Travel Agency MongoDB Server Running');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
