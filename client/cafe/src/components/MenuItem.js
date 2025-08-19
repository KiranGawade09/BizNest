import React, { useState } from 'react';
import '../styles/MenuItem.css';
import { useNavigate } from 'react-router-dom';

const menuData = {
    'Hot Beverages': [
        { name: 'Cappuccino', price: 150, description: 'Rich espresso with steamed milk and a light layer of foam.', image: '/Images/coffee.jpeg' },
        { name: 'Latte', price: 160, description: 'Smooth espresso mixed with steamed milk and foam.', image: '/Images/Latte.jpeg' },
        { name: 'Americano', price: 130, description: 'Smooth espresso mixed with hot water.', image: '/Images/Aemericano.jpeg' },
        { name: 'Cappuccino', price: 150, description: 'Rich espresso with steamed milk and a light layer of foam.', image: '/Images/coffee.jpeg' },
        { name: 'Latte', price: 160, description: 'Smooth espresso mixed with steamed milk and foam.', image: '/Images/Latte.jpeg' },
        { name: 'Americano', price: 130, description: 'Smooth espresso mixed with hot water.', image: '/Images/Aemericano.jpeg' },
        { name: 'Americano', price: 130, description: 'Smooth espresso mixed with hot water.', image: '/Images/Aemericano.jpeg' },
        { name: 'Cappuccino', price: 150, description: 'Rich espresso with steamed milk and a light layer of foam.', image: '/Images/coffee.jpeg' },
 
    ],
    'Cold Beverages': [
        { name: 'Iced Coffee', price: 140, description: 'Chilled coffee served with ice cubes.', image: '/Images/Icedcoffee.jpeg' },
        { name: 'Mango Shake', price: 130, description: 'Fresh mango blended with milk and ice cream.', image: '/Images/Mangoshake.jpeg' },
        { name: 'Cold coffee', price: 150, description: 'Chilled coffee served with ice cubes.', image: '/Images/coldcoffee.jpeg' },
        { name: 'Oreo Shake', price: 150, description: 'Fresh oreo blended with milk and ice cream.', image: '/Images/Oreoshake.jpeg' },
    ],
    'Side Items': [
        { name: 'Muffin', price: 70, description: 'Soft and fluffy muffin with chocolate chips.', image: '/Images/muffin.jpeg' },
        { name: 'Pastry', price: 90, description: 'Delicious chocolate pastry with creamy layers.', image: '/Images/pastry.jpeg' },
    ]
};

const MenuItem = () => {
    const [selectedCategory, setSelectedCategory] = useState('Hot Beverages');
    const [cart, setCart] = useState([]);
    const navigate = useNavigate();

    const addToCart = (item) => {
        const existingItem = cart.find((cartItem) => cartItem.name === item.name);
        if (existingItem) {
            setCart(cart.map(cartItem =>
                cartItem.name === item.name 
                ? { ...cartItem, quantity: cartItem.quantity + 1 } 
                : cartItem
            ));
        } else {
            setCart([...cart, { ...item, quantity: 1 }]);
        }
    };

    const removeFromCart = (item) => {
        const updatedCart = cart.map(cartItem =>
            cartItem.name === item.name 
            ? { ...cartItem, quantity: cartItem.quantity - 1 } 
            : cartItem
        ).filter(cartItem => cartItem.quantity > 0);

        setCart(updatedCart);
    };

    const handleCheckout = () => {
        navigate('/checkout', { state: { cart } });
    };

    return (
        <div className="menu-container">
            <aside className="category-sidebar">
                {Object.keys(menuData).map((category) => (
                    <button
                        key={category}
                        className={selectedCategory === category ? 'active' : ''}
                        onClick={() => setSelectedCategory(category)}
                    >
                        {category}
                    </button>
                ))}
            </aside>

            <div className="menu-content">
                <div className="menu-items">
                    {menuData[selectedCategory].map((item, index) => (
                        <div key={index} className="menu-item-card">
                            <h3>{item.name}</h3>
                            <p className="price">₹{item.price}</p>
                            <div className="item-image-section">
                                <img src={item.image} alt={item.name} className="item-image" />
                                <div className="quantity-controls">
                                    <button onClick={() => removeFromCart(item)}>-</button>
                                    <span>{cart.find(cartItem => cartItem.name === item.name)?.quantity || 0}</span>
                                    <button onClick={() => addToCart(item)}>+</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {cart.length > 0 && (
                    <div className="checkout-section">
                        <button className="checkout-btn" onClick={handleCheckout}>
                            Checkout ({cart.reduce((total, item) => total + item.quantity, 0)} items)
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MenuItem;
