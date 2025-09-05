import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './components/App';
import './theme.scss';

window.addEventListener('load', () => {
    const rootElement = document.getElementById('react-root');
    if (rootElement) {
        const root = ReactDOM.createRoot(rootElement);
        root.render(<App />);
    } 
});

// BigCommerce specific event handlers
document.addEventListener('cart-item-add', (event) => {
    // Handle cart updates
    console.log('Item added to cart:', event.detail);
});

document.addEventListener('cart-item-remove', (event) => {
    // Handle cart updates
    console.log('Item removed from cart:', event.detail);
});

// Export for potential external usage
window.RustoleumTheme = {
    init: () => {
        console.log('Rustoleum Theme initialized');
    }
};
