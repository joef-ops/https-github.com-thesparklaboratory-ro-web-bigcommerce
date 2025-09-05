import React, { memo } from 'react';
import { useTheme } from '../ThemeProvider';

const HomePage = memo(({ data }) => {
    const theme = useTheme();

    return (
        <div className="homepage">
            <section className="hero-section">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Welcome to Rustoleum Home
                    </h1>
                    <p className="hero-description">
                        Discover premium protective coatings and paints for your home projects.
                    </p>
                    <button className="cta-button">
                        Shop Now
                    </button>
                </div>
            </section>

            {data?.products?.featured && (
                <section className="featured-products">
                    <div className="container">
                        <h2 className="section-title">Featured Products</h2>
                        <div className="product-grid">
                            {data.products.featured.map((product) => (
                                <div key={product.id} className="product-card">
                                    <div className="product-image">
                                        <img 
                                            src={product.image?.url_standard || '/assets/images/placeholder.jpg'} 
                                            alt={product.name}
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="product-info">
                                        <h3 className="product-name">{product.name}</h3>
                                        <div className="product-price">
                                            {product.price?.formatted || 'Price on request'}
                                        </div>
                                        <button 
                                            className="add-to-cart-btn"
                                            onClick={() => handleAddToCart(product.id)}
                                        >
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <section className="brand-story">
                <div className="container">
                    <div className="story-content">
                        <h2>Trusted Protection Since 1921</h2>
                        <p>
                            For over a century, Rust-Oleum has been the trusted choice for 
                            protective coatings and paints. Our innovative products help 
                            homeowners and professionals protect and beautify their projects.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
});

const handleAddToCart = (productId) => {
    // Dispatch BigCommerce cart event
    const event = new CustomEvent('cart-item-add', {
        detail: { productId }
    });
    document.dispatchEvent(event);
};

HomePage.displayName = 'HomePage';

export default HomePage;
