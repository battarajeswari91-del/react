import React, { useState } from 'react';
import { Products } from '../data/Products';
import { Link } from 'react-router-dom';
function ProductList({ addToCart, addToWishList }) {
    const [view, setView] = useState('list-view');
    const [searchTerm, setSearchTerm] = useState('');
    const filteredProducts = Products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return (
        <div className='product-list'>
            <div className='button-view'>
                <input
                    className='button-search'
                    type="text"
                    placeholder="Search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)} />
                <div className='button-group'>
                    <button onClick={() => setView('list-view')}>List View</button>
                    <button onClick={() => setView('grid-view')}>Grid View</button>
                </div>

            </div>
            <div className={view === 'list-view' ? 'list-view' : 'grid-view'}>
                <div>{filteredProducts.map(product => (
                    <div key={product.id}> <Link to={`/product/${product.id}`}>
                        <h2>{product.name}</h2>
                        <div className='product-item'>
                            <ul>
                                <img src={product.image} />
                            </ul>
                            <div className={`product-details ${view === 'list-view' ? 'list-view-details' : 'grid-view-details'}`}>
                                <p>price : ${product.price}</p>
                                <p>color : {product.color}</p>
                                <p>description : {product.description}</p>
                                <p>code:{product.id}</p>
                            </div>
                        </div>
                    </Link>
                        <div className='button-container'>
                            <button className='button-add' onClick={() => addToCart(product)}>add to cart</button>
                            <button className='button-buy'>buy now</button>
                            <button className='button-wishlist' onClick={() => addToWishList(product)}>wishlist</button>
                        </div>
                        {view === "list-view" && <hr />}
                    </div>
                ))}
                </div>
            </div>
        </div >
    );
}

export default ProductList;

// product details page
