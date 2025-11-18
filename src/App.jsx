import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Cart from './Page/Cart';
import CustomerPage from './Page/Customer';
import AdminPage from './Page/Admin';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState([]);

  const handleAddToCart = (product) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.id === product.id);
      if (existing) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (id) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const handleIncreaseQuantity = (id) => {
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const handleDecreaseQuantity = (id) => {
    setCart(prevCart =>
      prevCart
        .map(item =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            path='/'
            element={
              <CustomerPage
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                cart={cart}
                onAddToCart={handleAddToCart}
                onRemove={handleRemoveFromCart}
                onIncrease={handleIncreaseQuantity}
                onDecrease={handleDecreaseQuantity}
                onClearCart={handleClearCart}
              />
            }
          />
          <Route
            path='/customer'
            element={
              <CustomerPage
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                cart={cart}
                onAddToCart={handleAddToCart}
                onRemove={handleRemoveFromCart}
                onIncrease={handleIncreaseQuantity}
                onDecrease={handleDecreaseQuantity}
                onClearCart={handleClearCart}
              />
            }
          />
          <Route
            path='/cart'
            element={
              <Cart
                cart={cart}
                onRemove={handleRemoveFromCart}
                onIncrease={handleIncreaseQuantity}
                onDecrease={handleDecreaseQuantity}
              />
            }
          />
          <Route path='/admin' element={<AdminPage />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
