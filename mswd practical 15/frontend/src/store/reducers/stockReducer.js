import { BUY_TV, BUY_AC, SET_INITIAL_STOCK } from '../actions/stockActions';

const initialState = {
    tvStock: 50,
    acStock: 30
};

const stockReducer = (state = initialState, action) => {
    switch (action.type) {
        case SET_INITIAL_STOCK:
            return {
                ...state,
                tvStock: action.payload.tv,
                acStock: action.payload.ac
            };
        case BUY_TV:
            return {
                ...state,
                tvStock: state.tvStock - action.payload
            };
        case BUY_AC:
            return {
                ...state,
                acStock: state.acStock - action.payload
            };
        default:
            return state;
    }
};

export default stockReducer;
