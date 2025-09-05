import React, { useState, useEffect } from 'react';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import CategoryPage from './pages/CategoryPage';
import { ThemeProvider } from './ThemeProvider';

const App = () => {
    const [bcData, setBcData] = useState(null);
    const [pageType, setPageType] = useState('home');

   useEffect(() => {
    // Get BigCommerce data from window
    if (window.BCData) {
        setBcData(window.BCData);
    }

    // Determine page type from DOM
    const rootElement = document.getElementById('react-root');
    if (rootElement) {
        setPageType(rootElement.dataset.pageType);
    }
}, []);

useEffect(() => { 
    if (window.BCData) {
        console.log("Product:", window.BCData.product?.url);
        console.log("Category products:", window.BCData.category?.products.map(p => p.url));
    }
}, []);


    if (!bcData) {
        return <div className="loading-spinner">Loading...</div>;
    }

    const renderPage = () => {
        switch (pageType) {
            case 'product':
                return <ProductPage product={bcData.product} />;
            case 'category':
                return <CategoryPage category={bcData.category} />;
            case 'home':
            default:
                return <HomePage data={bcData} />;
        }
    };

    return (
        <ThemeProvider theme={bcData.context}>
            <div className="react-app">
                {renderPage()}
            </div>
        </ThemeProvider>
    );
};

export default App;
