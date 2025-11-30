import React from 'react';

const Checkout: React.FC = () => {
    return (
        <div>
            <h1>Checkout</h1>
            <form>
                <div>
                    <label htmlFor="name">Name:</label>
                    <input type="text" id="name" name="name" required />
                </div>
                <div>
                    <label htmlFor="email">Email:</label>
                    <input type="email" id="email" name="email" required />
                </div>
                <div>
                    <label htmlFor="address">Shipping Address:</label>
                    <textarea id="address" name="address" required></textarea>
                </div>
                <div>
                    <label htmlFor="payment">Payment Information:</label>
                    <input type="text" id="payment" name="payment" required />
                </div>
                <button type="submit">Complete Purchase</button>
            </form>
        </div>
    );
};

export default Checkout;