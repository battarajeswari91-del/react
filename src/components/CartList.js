import React from 'react';
import { Link } from 'react-router-dom';

function CartList({ cart = [], removeFromCart }) {
    return (
        <div className='product-list'>
            <div className='button-view'>
                <div className='button-group'>
                    <button onClick={() => window.history.back()}>Back to Shopping</button>
                </div>
                <h2>Your Shopping Cart ({cart.length})</h2>
            </div>
            <div className='list-view'>
                {cart.length === 0 ? (
                    <p className='one'>Your cart is empty.</p>
                ) : (
                    cart.map(product => (
                        <div key={product.id}>
                            <Link to={`/product/${product.id}`}>
                                <h2>{product.name}</h2>
                                <div className='product-item'>
                                    <ul>
                                        <img src={product.image} alt={product.name} />
                                    </ul>
                                    <div className='product-details list-view-details'>
                                        <p>price : ${product.price}</p>
                                        <p>color : {product.color}</p>
                                        <p>description : {product.description}</p>
                                        <p>code:{product.id}</p>
                                    </div>
                                </div>
                            </Link>
                            <div className='button-container'>
                                <button className='button-remove' onClick={() => removeFromCart(product.id)}>remove</button>
                                <button className='button-buy'>buy now</button>
                            </div>
                            <hr />
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default CartList;