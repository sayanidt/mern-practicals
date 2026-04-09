import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { buyAC } from '../store/actions/stockActions';
import axios from 'axios';
import './Card.css';

const AC = () => {
    const acStock = useSelector(state => state.stock.acStock);
    const dispatch = useDispatch();

    const handleBuy = async () => {
        try {
            const response = await axios.post('http://localhost:5000/api/stock/buy/ac', { quantity: 1 });
            if (response.status === 200) {
                dispatch(buyAC(1));
            }
        } catch (error) {
            console.error('Error buying AC:', error);
            alert(error.response?.data?.error || 'Failed to buy AC');
        }
    };

    return (
        <div className="card">
            <h2>Air Conditioner (AC)</h2>
            <div className="image-container">
                <img src="https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&q=80&w=300&h=200" alt="AC" />
            </div>
            <div className="info">
                <p>Current Stock: <span className="stock-badge">{acStock}</span></p>
                <button className="buy-btn" onClick={handleBuy} disabled={acStock <= 0}>
                    {acStock > 0 ? 'Buy AC' : 'Out of Stock'}
                </button>
            </div>
        </div>
    );
};

export default AC;
