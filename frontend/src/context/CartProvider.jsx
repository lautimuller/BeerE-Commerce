import { useReducer, useCallback } from 'react';
import { CartContext } from './cartContext.js';

const cartReducer = (state, action) => {
  switch (action.type) {

    case 'ADD_ITEM': {
      const existing = state.items.find(
        (i) => i.sku === action.payload.sku
      );

      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.sku === action.payload.sku
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        };
      }

      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }],
      };
    }

    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter((i) => i.sku !== action.payload.sku),
      };

      case 'UPDATE_QTY': {
        if (action.payload.quantity <= 0) {
          return {
            ...state,
            items: state.items.filter((i) => i.sku !== action.payload.sku),
          };
        }
      
        const item = state.items.find((i) => i.sku === action.payload.sku);
      
        // ← validate against stock before updating
        if (item && action.payload.quantity > item.stock) {
          return state; // silently ignore — caller handles the alert
        }
      
        return {
          ...state,
          items: state.items.map((i) =>
            i.sku === action.payload.sku
              ? { ...i, quantity: action.payload.quantity }
              : i
          ),
        };
      }

    case 'CLEAR_CART':
      return { ...state, items: [] };

    default:
      return state;
  }
};

const initialState = { items: [] };

const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addItem = useCallback((item) => {
    const existing = state.items.find((i) => i.sku === item.sku);
  
    if (existing && existing.quantity >= item.stock) {
      window.alert(`No more stock available for ${item.brand} (${item.skuName}). Only ${item.stock} units in stock.`);
      return;
    }
  
    dispatch({ type: 'ADD_ITEM', payload: item });
  }, [state.items]);
  const removeItem = useCallback((sku)  => dispatch({ type: 'REMOVE_ITEM', payload: { sku } }),     []);
  const updateQty = useCallback((sku, quantity) => {
    const item = state.items.find((i) => i.sku === sku);
  
    if (item && quantity > item.stock) {
      window.alert(`Only ${item.stock} units available for ${item.brand}.`);
      return;
    }
  
    dispatch({ type: 'UPDATE_QTY', payload: { sku, quantity } });
  }, [state.items]);
  const clearCart  = useCallback(()     => dispatch({ type: 'CLEAR_CART' }),                        []);

  const totalItems = state.items.reduce((acc, i) => acc + i.quantity, 0);
  const totalPrice = state.items.reduce((acc, i) => acc + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{
      items: state.items,
      totalItems,
      totalPrice,
      addItem,
      removeItem,
      updateQty,
      clearCart,
    }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
