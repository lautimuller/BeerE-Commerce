import { useReducer, useCallback, useMemo } from "react";
import { CartContext } from "./cartContext.js";

const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.items.find((i) => i.sku === action.payload.sku);

      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.sku === action.payload.sku
              ? { ...i, quantity: i.quantity + 1 }
              : i,
          ),
        };
      }

      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }],
      };
    }

    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter((i) => i.sku !== action.payload.sku),
      };

    case "UPDATE_QTY": {
      if (action.payload.quantity <= 0) {
        return {
          ...state,
          items: state.items.filter((i) => i.sku !== action.payload.sku),
        };
      }

      const item = state.items.find((i) => i.sku === action.payload.sku);

      if (item && action.payload.quantity > item.stock) {
        return state;
      }

      return {
        ...state,
        items: state.items.map((i) =>
          i.sku === action.payload.sku
            ? { ...i, quantity: action.payload.quantity }
            : i,
        ),
      };
    }

    case "CLEAR_CART":
      return { ...state, items: [] };

    default:
      return state;
  }
};

const initialState = { items: [] };

/**
 * Cart provider
 * @param {Object} children - The children components
 * @returns {Object} The cart context
 */
const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  /**
   * Add an item to the cart
   * @param {Object} item - The item to add
   * @returns {void}
   */
  const addItem = useCallback(
    (item) => {
      const existing = state.items.find((i) => i.sku === item.sku);

      if (existing && existing.quantity >= item.stock) {
        window.alert(
          `No more stock available for ${item.brand} (${item.skuName}). Only ${item.stock} units in stock.`,
        );
        return;
      }

      dispatch({ type: "ADD_ITEM", payload: item });
    },
    [state.items],
  );

  /**
   * Remove an item from the cart
   * @param {string} sku - The SKU of the item to remove
   * @returns {void}
   */
  const removeItem = useCallback(
    (sku) => dispatch({ type: "REMOVE_ITEM", payload: { sku } }),
    [],
  );

  /**
   * Update the quantity of an item in the cart
   * @param {string} sku - The SKU of the item to update
   * @param {number} quantity - The new quantity
   * @returns {void}
   */
  const updateQty = useCallback(
    (sku, quantity) => {
      const item = state.items.find((i) => i.sku === sku);

      if (item && quantity > item.stock) {
        window.alert(`Only ${item.stock} units available for ${item.brand}.`);
        return;
      }

      dispatch({ type: "UPDATE_QTY", payload: { sku, quantity } });
    },
    [state.items],
  );

  /**
   * Clear the cart
   * @returns {void}
   */
  const clearCart = useCallback(() => dispatch({ type: "CLEAR_CART" }), []);

  const value = useMemo(
    () => ({
      items: state.items,
      totalItems: state.items.reduce((acc, i) => acc + i.quantity, 0),
      totalPrice: state.items.reduce((acc, i) => acc + i.price * i.quantity, 0),
      addItem,
      removeItem,
      updateQty,
      clearCart,
    }),
    [state.items, addItem, removeItem, updateQty, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartProvider;
