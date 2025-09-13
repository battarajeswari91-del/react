import React from 'react';
import { Link } from 'react-router-dom';
function Header({ cart = [], wishList = [] }) {
    return (
        <div>
            <header>
                <p className="one">welcome to my store</p>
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