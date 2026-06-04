import React from 'react';
import { useParams } from 'react-router-dom';
import { Products } from '../data/Products';

const ProductDetailsPage = ({ addToCart, addToWishList }) => {
    const { productId } = useParams();
    const product = Products.find(p => String(p.id) === productId);

    if (!product) {
        return <div className="product-details-container">Product not found.</div>;
    }

    return (
        <div className="product-details-container">
            <div className='product-item'>
                <h2>{product.name}</h2>
                <img src={product.image} alt={product.name} />
                <div className="product-details">
                    <p>price : ${product.price}</p>
                    <p>color : {product.color}</p>
                    <p>description : {product.description}</p>
                    <p>code:{product.id}</p>
                </div>
            </div>
            <div className='button-container'>
                <button className='button-add' onClick={() => addToCart(product)}>add to cart</button>
                <button className='button-buy'>buy now</button>
                <button className='button-wishlist' onClick={() => addToWishList(product)}>wishlist</button>
            </div>
        </div>
    );
};

export default ProductDetailsPage;