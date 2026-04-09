import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
    const [balance, setBalance] = useState(0);
    const [amount, setAmount] = useState('');

    useEffect(() => {
        fetchBalance();
    }, []);

    const fetchBalance = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/balance');
            setBalance(response.data.balance);
        } catch (error) {
            console.error('Error fetching balance:', error);
        }
    };

    const handleDeposit = async () => {
        if (!amount || Number(amount) <= 0) return;
        try {
            const response = await axios.post('http://localhost:5000/api/deposit', { amount: Number(amount) });
            setBalance(response.data.balance);
            setAmount('');
        } catch (error) {
            console.error('Error depositing:', error);
        }
    };

    const handleWithdraw = async () => {
        if (!amount || Number(amount) <= 0) return;
        try {
            const response = await axios.post('http://localhost:5000/api/withdraw', { amount: Number(amount) });
            setBalance(response.data.balance);
            setAmount('');
        } catch (error) {
            alert('Insufficient funds or invalid amount');
        }
    };

    return (
        <div className="App">
            <header className="app-header">
                <h1>Basic Banking Application</h1>
            </header>
            <main className="banking-container">
                <h2>Current Balance: ${balance}</h2>
                <div className="actions">
                    <input 
                        type="number" 
                        value={amount} 
                        onChange={(e) => setAmount(e.target.value)} 
                        placeholder="Enter amount"
                    />
                    <button onClick={handleDeposit}>Deposit</button>
                    <button onClick={handleWithdraw}>Withdraw</button>
                </div>
            </main>
        </div>
    );
}

export default App;
