import React, { useState } from "react";
import ProductList from "./ProductList";
import "./App.css";
import mobile from "./Images/mobile.jpg";
import laptop from "./Images/laptop.jpg";
import headphones from "./Images/headphones.jpg";
import smartwatch from "./Images/smartwatch.jpg";
import speaker from "./Images/speaker.jpg";

function App() {
    const [items] = useState([
        {
            id: 1,
            name: "Mobile",
            price: "₹20000",
            image: mobile,
            desc: "Smartphone device",
            rating: "4.5",
            category: "Electronics"
        },
        {
            id: 2,
            name: "Laptop",
            price: "₹50000",
            image: laptop,
            desc: "Portable computer",
            rating: "4.7",
            category: "Electronics"
        },
        {
            id: 3,
            name: "Headphones",
            price: "₹2000",
            image: headphones,
            desc: "Audio device",
            rating: "4.3",
            category: "Accessories"
        },
        {
            id: 4,
            name: "Watch",
            price: "₹3000",
            image: smartwatch,
            desc: "Smart wearable",
            rating: "4.2",
            category: "Wearables"
        },
        {
            id: 5,
            name: "Speaker",
            price: "₹2500",
            image: speaker,
            desc: "Sound system",
            rating: "4.4",
            category: "Audio"
        }
    ]);

    return (
        <div>
            <h1 className="title">Product Display</h1>
            <ProductList items={items} />
        </div>
    );
}

export default App;