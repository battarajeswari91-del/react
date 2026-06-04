import React from 'react';
import { Link } from 'react-router-dom';
function Header({ cart = [], wishList = [] }) {
    return (
        <div>
            <header>
                <p>welcome to my store</p>
                <Link to={'/'} className='button-home'>
                    Home
                </Link>
                <Link to={'/login'} className='button-login'>
                    Login
                </Link>
                <Link to={'/cartList'} className='button-cart'>
                    cartList ({cart.length})
                </Link>
                <Link to={'/wishList'} className='button-wishlist'>
                    wishList ({wishList.length})
                </Link>
            </header>
        </div>

    )
}
export default Header;