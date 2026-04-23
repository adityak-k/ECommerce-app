import React from "react";
import Product from "./Product";

function ProductList(props) {
    return (
        <div className="container">
            {props.items.map((item) => (
                <Product
                    key={item.id}
                    name={item.name}
                    price={item.price}
                    image={item.image}
                    desc={item.desc}
                    rating={item.rating}
                    category={item.category}
                />
            ))}
        </div>
    );
}

export default ProductList;