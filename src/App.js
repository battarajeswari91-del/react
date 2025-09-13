import React, { useState } from 'react';
import './App.css';
import ProductList from './components/ProductList';
import Header from './components/Header';
import Footer from './components/Footer';
import { Route, Routes } from 'react-router-dom';
import ProductDetails from './components/ProductDetails';
import CartList from './components/CartList';
import WishList from './components/WishList';
import './components/logo.svg';
function App() {
  const [wishList, setWishList] = useState([]);
  const [cart, setCart] = useState([]);
  const addToCart = (product) => {
    setCart([...cart, product]);
    alert('item added to cart');
  };
  const addToWishList = (product) => {
    setWishList([...wishList, product]);
    alert('item added to wishlist');
  };
  return (
    <div className="App">
      <Header cart={cart} wishList={wishList} />
      <Routes>
        <Route path="/product/:id" element={<ProductDetails addToCart={addToCart} addToWishList={addToWishList} />} />
        <Route path="/" element={<ProductList addToCart={addToCart} addToWishList={addToWishList} />} />
        <Route path="/cartList" element={<CartList cart={cart} />} />
        <Route path="/wishList" element={<WishList wishList={wishList} />} />
      </Routes>
      <Footer />
    </div>
  );
}
export default App;


// 1. localstorage - 
// 2. redux store