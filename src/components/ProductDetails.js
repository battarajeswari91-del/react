import React from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { Products } from '../data/Products';


const ProductDetails = ({ addToCart, addToWishList }) => {
    const { id } = useParams();
    const location = useLocation();
    const product = Products.find(product => product.id === id);

    if (!product) {
        return <div>Product not found</div>;
    }

    return (
        <div className='product-details-view'>
            <h2>{product.name}</h2>
            <img src={product.image} alt={product.name} />
            <div className='product-info'>
                <p>Price: ${product.price}</p>
                <p>Color: {product.color}</p>
                <p>Description: {product.description}</p>
                <p>id: {product.id}</p>
                <button onClick={() => window.history.back()}>back to list</button>
                <button className='button-add' onClick={() => addToCart(product)}>add to cart</button>
                <button className='button-buy'>buy now</button>
                <button className='button-wishlist' onClick={() => addToWishList(product)}>wishlist</button>
            </div>
        </div>
    )
}

export default ProductDetails;