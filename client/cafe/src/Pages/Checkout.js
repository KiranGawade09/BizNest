import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/Checkout.css';

const Checkout = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { cart = [] } = location.state || {};  

    const removeItem = (item) => {
        const updatedCart = cart.filter(cartItem => cartItem.name !== item.name);
        navigate('/checkout', { state: { cart: updatedCart } });  
    };

    const calculateTotal = () => {
        return cart.reduce((total, item) => total + item.price * item.quantity, 0);
    };

    const handleConfirmOrder = async () => {
        if (cart.length === 0) return;

        try {
            const orderData = {
                items: cart.map(item => ({
                    menuItemId: item.id,
                    quantity: item.quantity
                }))
            };

            await axios.post('http://localhost:5000/api/confirm-order', orderData);


            alert('Order confirmed successfully!');
            navigate('/staff-dashboard');
        } catch (error) {
            console.error('Error confirming order:', error);
            alert('Failed to confirm order. Please try again.');
        }
    };

    return (
        <div className="checkout-container">
            <h2>Checkout</h2>

            {cart.length === 0 ? (
                <p>Your cart is empty. Add some items from the menu.</p>
            ) : (
                <>
                    <div className="checkout-items">
                        {cart.map((item, index) => (
                            <div key={index} className="checkout-item">
                                <img src={item.image} alt={item.name} className="checkout-item-image" />
                                <div className="checkout-item-details">
                                    <h3>{item.name}</h3>
                                    <p>₹{item.price} x {item.quantity}</p>
                                    <button 
                                        className="remove-btn" 
                                        onClick={() => removeItem(item)}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="checkout-summary">
                        <h3>Total: ₹{calculateTotal()}</h3>
                        <button className="confirm-btn" onClick={handleConfirmOrder}>
                            Confirm Order
                        </button>
                        <button className="back-btn" onClick={() => navigate('/menu')}>
                            Back to Menu
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default Checkout;
