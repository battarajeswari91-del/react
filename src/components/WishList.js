import React from 'react'

export default function WishList({ wishList }) {
    return (
        <div className='product-details-view'>
            {wishList.map(product => (
                <div key={product.id}>
                    <h2>{product.name}</h2>
                    <img src={product.image} alt={product.name} />
                    <div className='product-info'>
                        <p>Price: ${product.price}</p>
                        <p>Color: {product.color}</p>
                        <p>Description: {product.description}</p>
                        <p>id: {product.id}</p>
                    </div>
                </div>
            ))}
            <button onClick={() => window.history.back()}>back to list</button>
        </div>
    )
}
