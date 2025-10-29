import React, { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    loadCartFromStorage();
  }, []);

  useEffect(() => {
    calculateTotals();
    saveCartToStorage();
  }, [cart]);

  const loadCartFromStorage = () => {
    const savedCart = localStorage.getItem('burgerking_cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  };

  const saveCartToStorage = () => {
    localStorage.setItem('burgerking_cart', JSON.stringify(cart));
  };

  const calculateTotals = () => {
    const items = cart.reduce((total, item) => total + item.quantity, 0);
    const price = cart.reduce((total, item) => total + (item.quantity * item.product.finalPrice), 0);
    
    setTotalItems(items);
    setTotalPrice(price);
  };

  const addToCart = (product, quantity = 1, specialInstructions = '') => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => 
        item.product.id === product.id && 
        item.specialInstructions === specialInstructions
      );

      if (existingItem) {
        return prevCart.map(item =>
          item.product.id === product.id && item.specialInstructions === specialInstructions
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prevCart, {
          id: Date.now(),
          product,
          quantity,
          specialInstructions,
          unitPrice: product.finalPrice,
          totalPrice: product.finalPrice * quantity
        }];
      }
    });
  };

  const removeFromCart = (itemId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }

    setCart(prevCart => 
      prevCart.map(item => {
        if (item.id === itemId) {
          return {
            ...item,
            quantity,
            totalPrice: item.unitPrice * quantity
          };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartSummary = () => {
    const subtotal = totalPrice;
    const tax = subtotal * 0.18; // 18% GST
    const deliveryFee = subtotal > 500 ? 0 : 50;
    const discount = 0; // Can be extended for promo codes
    const grandTotal = subtotal + tax + deliveryFee - discount;

    return {
      subtotal,
      tax,
      deliveryFee,
      discount,
      grandTotal
    };
  };

  const value = {
    cart,
    totalItems,
    totalPrice,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartSummary
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};