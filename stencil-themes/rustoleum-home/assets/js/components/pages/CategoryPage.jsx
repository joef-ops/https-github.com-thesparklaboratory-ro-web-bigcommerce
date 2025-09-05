import React, { memo, useState, useMemo } from 'react';
import { useTheme } from '../ThemeProvider';

const CategoryPage = memo(({ category, products }) => {
    const theme = useTheme();
    const [sortBy, setSortBy] = useState('featured');
    const [viewMode, setViewMode] = useState('grid');

    const sortedProducts = useMemo(() => {
        if (!products) return [];
        
        const productsCopy = [...products];
        
        switch (sortBy) {
            case 'price-low':
                return productsCopy.sort((a, b) => (a.price?.value || 0) - (b.price?.value || 0));
            case 'price-high':
                return productsCopy.sort((a, b) => (b.price?.value || 0) - (a.price?.value || 0));
            case 'name':
                return productsCopy.sort((a, b) => a.name.localeCompare(b.name));
            case 'newest':
                return productsCopy.sort((a, b) => new Date(b.date_created) - new Date(a.date_created));
            case 'featured':
            default:
                return productsCopy;
        }
    }, [products, sortBy]);

    if (!category) {
        return <div>Category not found</div>;
    }

    return (
        <div className="category-page">
            <div className="container">
                <div className="category-header">
                    <h1 className="category-title">{category.name}</h1>
                    {category.description && (
                        <div 
                            className="category-description"
                            dangerouslySetInnerHTML={{ __html: category.description }}
                        />
                    )}
                </div>

                <div className="category-controls">
                    <div className="results-count">
                        {sortedProducts.length} {sortedProducts.length === 1 ? 'product' : 'products'}
                    </div>
                    
                    <div className="category-actions">
                        <div className="view-toggle">
                            <button
                                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                                onClick={() => setViewMode('grid')}
                                aria-label="Grid view"
                            >
                                ⊞
                            </button>
                            <button
                                className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                                onClick={() => setViewMode('list')}
                                aria-label="List view"
                            >
                                ☰
                            </button>
                        </div>

                        <select
                            className="sort-select"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            <option value="featured">Featured</option>
                            <option value="newest">Newest</option>
                            <option value="name">Name A-Z</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                        </select>
                    </div>
                </div>

                {sortedProducts.length > 0 ? (
                    <div className={`product-listing ${viewMode}-view`}>
                        {sortedProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                viewMode={viewMode}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="no-products">
                        <h2>No products found</h2>
                        <p>Try adjusting your search or browse other categories.</p>
                    </div>
                )}
            </div>
        </div>
    );
});

const ProductCard = memo(({ product, viewMode }) => {
    const handleAddToCart = () => {
        const event = new CustomEvent('cart-item-add', {
            detail: { productId: product.id }
        });
        document.dispatchEvent(event);
    };

    const cardClass = `product-card ${viewMode}-card`;

    return (
        <div className={cardClass}>
            <div className="product-image">
                <a href={product.url}>
                    <img 
                        src={product.image?.url_standard || '/assets/images/placeholder.jpg'} 
                        alt={product.name}
                        loading="lazy"
                    />
                </a>
                {product.sale_price && (
                    <div className="sale-badge">Sale</div>
                )}
            </div>
            
            <div className="product-info">
                <h3 className="product-name">
                    <a href={product.url}>{product.name}</a>
                </h3>
                
                <div className="product-price">
                    {product.sale_price ? (
                        <>
                            <span className="sale-price">{product.sale_price.formatted}</span>
                            <span className="original-price">{product.price?.formatted}</span>
                        </>
                    ) : (
                        <span className="price">{product.price?.formatted || 'Price on request'}</span>
                    )}
                </div>

                {viewMode === 'list' && product.summary && (
                    <p className="product-summary">{product.summary}</p>
                )}

                <div className="product-actions">
                    <button
                        className="add-to-cart-btn"
                        onClick={handleAddToCart}
                        disabled={!product.availability || product.availability === 'disabled'}
                    >
                        {product.availability === 'disabled' ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                    <a href={product.url} className="view-details-btn">
                        View Details
                    </a>
                </div>
            </div>
        </div>
    );
});

CategoryPage.displayName = 'CategoryPage';
ProductCard.displayName = 'ProductCard';

export default CategoryPage;
