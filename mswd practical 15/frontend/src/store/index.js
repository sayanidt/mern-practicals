import { configureStore } from '@reduxjs/toolkit';
import stockReducer from './reducers/stockReducer';

const store = configureStore({
    reducer: {
        stock: stockReducer
    }
});

export default store;
