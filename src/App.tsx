// src/App.tsx
import type { Product } from './types';
import ProductCard from './components/ProductCard';
import { rickAndMortyProducts } from './data';

function App() {
    // Обработчики событий
    const handleAddToCart = (product: Product) => {
        console.log(`Товар "${product.name}" добавлен в корзину`);
    };

    const handleViewDetails = (product: Product) => {
        console.log(`Просмотр деталей товара: ${product.name}`);
    };

    const handleIncreaseQuantity = (product: Product) => {
        console.log(`Увеличено количество товара ${product.name}`);
    };

    const handleDecreaseQuantity = (product: Product) => {
        console.log(`Уменьшено количество товара ${product.name}`);
    };

    return (
        <div className="container my-4">
            <h1 className="mb-4">Магазин "Рик и Морти"</h1>
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                {rickAndMortyProducts.map((product) => (
                    <div key={product.id} className="col">
                        <ProductCard
                            product={product}
                            onAddToCart={handleAddToCart}
                            onViewDetails={handleViewDetails}
                            onIncreaseQuantity={handleIncreaseQuantity}
                            onDecreaseQuantity={handleDecreaseQuantity}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;