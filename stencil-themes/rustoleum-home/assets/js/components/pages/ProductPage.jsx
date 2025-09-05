import React, { memo, useState } from 'react';
import { useTheme } from '../ThemeProvider';

const ProductPage = memo(({ product }) => {
    const theme = useTheme();
    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedOptions, setSelectedOptions] = useState({});
    const [quantity, setQuantity] = useState(1);

    if (!product) {
        return <div>Product not found</div>;
    }

    const handleOptionChange = (optionId, valueId) => {
        setSelectedOptions(prev => ({
            ...prev,
            [optionId]: valueId
        }));
    };

    const handleAddToCart = () => {
        const cartData = {
            productId: product.id,
            quantity,
            options: selectedOptions
        };

        // Dispatch BigCommerce cart event
        const event = new CustomEvent('cart-item-add', {
            detail: cartData
        });
        document.dispatchEvent(event);
    };

    return (
        <div className="product-page">
            <div className="container">
                <div className="product-layout">
                    <div className="product-images">
                        <div className="main-image">
                            <img 
                                src={product.images?.[selectedImage]?.url_zoom || product.main_image?.url_zoom}
                                alt={product.name}
                            />
                        </div>
                        {product.images && product.images.length > 1 && (
                            <div className="thumbnail-images">
                                {product.images.map((image, index) => (
                                    <button
                                        key={index}
                                        className={`thumbnail ${index === selectedImage ? 'active' : ''}`}
                                        onClick={() => setSelectedImage(index)}
                                    >
                                        <img src={image.url_thumbnail} alt={`${product.name} ${index + 1}`} />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="product-details">
                        <h1 className="product-title">{product.name}</h1>
                        
                        <div className="product-price">
                            {product.price?.formatted || 'Price on request'}
                        </div>

                        {product.description && (
                            <div 
                                className="product-description"
                                dangerouslySetInnerHTML={{ __html: product.description }}
                            />
                        )}

                        <div className="product-options">
                            {product.options?.map((option) => (
                                <div key={option.id} className="option-group">
                                    <label className="option-label">{option.display_name}</label>
                                    {option.type === 'swatch' ? (
                                        <div className="swatch-options">
                                            {option.values.map((value) => (
                                                <button
                                                    key={value.id}
                                                    className={`swatch ${selectedOptions[option.id] === value.id ? 'selected' : ''}`}
                                                    style={{ backgroundColor: value.hex_color }}
                                                    onClick={() => handleOptionChange(option.id, value.id)}
                                                    title={value.label}
                                                />
                                            ))}
                                        </div>
                                    ) : (
                                        <select
                                            className="option-select"
                                            value={selectedOptions[option.id] || ''}
                                            onChange={(e) => handleOptionChange(option.id, e.target.value)}
                                        >
                                            <option value="">Select {option.display_name}</option>
                                            {option.values.map((value) => (
                                                <option key={value.id} value={value.id}>
                                                    {value.label}
                                                </option>
                                            ))}
                                        </select>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="purchase-section">
                            <div className="quantity-selector">
                                <label htmlFor="quantity">Quantity:</label>
                                <input
                                    id="quantity"
                                    type="number"
                                    min="1"
                                    value={quantity}
                                    onChange={(e) => setQuantity(parseInt(e.target.value, 10))}
                                />
                            </div>

                            <button
                                className="add-to-cart-btn primary"
                                onClick={handleAddToCart}
                                disabled={!product.availability || product.availability === 'disabled'}
                            >
                                {product.availability === 'disabled' ? 'Out of Stock' : 'Add to Cart'}
                            </button>
                        </div>

                        {product.custom_fields && (
                            <div className="product-specs">
                                <h3>Specifications</h3>
                                <dl className="specs-list">
                                    {product.custom_fields.map((field) => (
                                        <React.Fragment key={field.id}>
                                            <dt>{field.name}</dt>
                                            <dd>{field.value}</dd>
                                        </React.Fragment>
                                    ))}
                                </dl>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
});

ProductPage.displayName = 'ProductPage';

export default ProductPage;
