import { useState } from 'react';
import type { Product } from './types';
import ProductCard from './components/ProductCard';
import { rickAndMortyProducts } from './data';

function App() {
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    const handleBuyClick = (product: Product) => {
        setSelectedProduct(product);
        alert(`Вы выбрали: ${product.name}`);
    };

    const filteredProducts = rickAndMortyProducts.filter((product) => {
        if (!searchQuery.trim()) return true;
        const query = searchQuery.toLowerCase();
        return (
            product.name.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query)
        );
    });

    return (
        <div className="container my-4">
            <h1 className="mb-4">Магазин "Рик и Морти"</h1>

            <div className="mb-3">
                <input
                    type="text"
                    className={`form-control ${searchQuery && filteredProducts.length === 0 ? 'is-invalid' : ''}`}
                    placeholder="Поиск товаров по названию или описанию..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && filteredProducts.length === 0 && (
                    <div className="invalid-feedback">Извините, по вашему запросу ничего не найдено.</div>
                )}
            </div>

            {selectedProduct && (
                <div className="alert alert-info mb-3" role="alert">
                    Выбранный товар: <strong>{selectedProduct.name}</strong>
                </div>
            )}

            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                {filteredProducts.map((product) => (
                    <div key={product.id} className="col">
                        <ProductCard
                            product={product}
                            onButtonClick={handleBuyClick}
                            buttonText="Купить"
                            buttonVariant={product.inStock ? 'primary' : 'secondary'}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;