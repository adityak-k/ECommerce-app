import React from 'react';

function Product(props) {
    return (
        <div className="card">
            <img src={props.image} alt="product" className="img" />
            <h3>{props.name}</h3>
            <p className="price">{props.price}</p>
            <p>{props.desc}</p>

            <p className="extra">Rating: {props.rating}</p>
            <p className="extra">Category: {props.category}</p>
        </div>
    );
}

export default Product;