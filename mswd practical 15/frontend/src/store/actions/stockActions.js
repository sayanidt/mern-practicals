export const BUY_TV = 'BUY_TV';
export const BUY_AC = 'BUY_AC';
export const SET_INITIAL_STOCK = 'SET_INITIAL_STOCK';

export const buyTV = (quantity = 1) => ({
    type: BUY_TV,
    payload: quantity
});

export const buyAC = (quantity = 1) => ({
    type: BUY_AC,
    payload: quantity
});

export const setInitialStock = (stock) => ({
    type: SET_INITIAL_STOCK,
    payload: stock
});
