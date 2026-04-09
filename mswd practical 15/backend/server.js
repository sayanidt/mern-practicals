const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// In-memory bank account
let account = {
    balance: 1000
};

// Get current balance
app.get('/api/balance', (req, res) => {
    res.json(account);
});

// Deposit money
app.post('/api/deposit', (req, res) => {
    const { amount = 0 } = req.body;
    if (amount > 0) {
        account.balance += amount;
        res.json({ message: 'Deposit successful', balance: account.balance });
    } else {
        res.status(400).json({ error: 'Invalid amount' });
    }
});

// Withdraw money
app.post('/api/withdraw', (req, res) => {
    const { amount = 0 } = req.body;
    if (amount > 0 && account.balance >= amount) {
        account.balance -= amount;
        res.json({ message: 'Withdrawal successful', balance: account.balance });
    } else {
        res.status(400).json({ error: 'Invalid amount or insufficient funds' });
    }
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
