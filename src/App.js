import React, { useState, useEffect } from 'react';
import './App.css';
import ProductList from './components/ProductList';
import Header from './components/Header';
import Footer from './components/Footer';
import { Route, Routes } from 'react-router-dom';
import CartList from './components/CartList';
import WishList from './components/WishList';
import ProductDetailsPage from './components/ProductDetailsPage';
import LoginPage from './LoginPage';
function App() {
  const [wishList, setWishList] = useState(() => {
    const storedWishList = localStorage.getItem('wishList');
    return storedWishList ? JSON.parse(storedWishList) : [];
  });
  const [cart, setCart] = useState(() => {
    const storedCart = localStorage.getItem('cart');
    return storedCart ? JSON.parse(storedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('wishList', JSON.stringify(wishList));
  }, [wishList]);

  const addToCart = (product) => {
    if (!cart.find(item => item.id === product.id)) {
      setCart([...cart, product]);
      alert('item added to cart');
    } else {
      alert('item already in cart');
    }
  };
  const addToWishList = (product) => {
    if (!wishList.find(item => item.id === product.id)) {
      setWishList([...wishList, product]);
      alert('item added to wishlist');
    } else {
      alert('item already in wishlist');
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const removeFromWishList = (productId) => {
    setWishList(wishList.filter(item => item.id !== productId));
  };

  return (
    <div className="App">
      <Header cart={cart} wishList={wishList} />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/product/:productId" element={<ProductDetailsPage addToCart={addToCart} addToWishList={addToWishList} />} />
        <Route path="/" element={<ProductList addToCart={addToCart} addToWishList={addToWishList} />} />
        <Route path="/cartList" element={<CartList cart={cart} removeFromCart={removeFromCart} />} />
        <Route path="/wishList" element={<WishList wishList={wishList} removeFromWishList={removeFromWishList} />} />
      </Routes>
      <Footer />
    </div>
  );
}
export default App;


// 1. localstorage - 
// 2. redux store