import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { buyTV } from '../store/actions/stockActions';
import axios from 'axios';
import './Card.css';

const TV = () => {
    const tvStock = useSelector(state => state.stock.tvStock);
    const dispatch = useDispatch();

    const handleBuy = async () => {
        try {
            const response = await axios.post('http://localhost:5000/api/stock/buy/tv', { quantity: 1 });
            if (response.status === 200) {
                dispatch(buyTV(1));
            }
        } catch (error) {
            console.error('Error buying TV:', error);
            alert(error.response?.data?.error || 'Failed to buy TV');
        }
    };

    return (
        <div className="card">
            <h2>Television (TV)</h2>
            <div className="image-container">
                <img src="https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=300&h=200" alt="TV" />
            </div>
            <div className="info">
                <p>Current Stock: <span className="stock-badge">{tvStock}</span></p>
                <button className="buy-btn" onClick={handleBuy} disabled={tvStock <= 0}>
                    {tvStock > 0 ? 'Buy TV' : 'Out of Stock'}
                </button>
            </div>
        </div>
    );
};

export default TV;
