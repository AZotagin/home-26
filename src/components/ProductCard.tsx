import type { ProductCardProps } from '../types';
import StandardButton from './StandardButton';

const ProductCard = ({ product, onAddToCart, onViewDetails, onIncreaseQuantity, onDecreaseQuantity }: ProductCardProps) => {

    // Обработчики, которые вызывают функции из props, передавая им товар
    const handleAddToCart = () => onAddToCart(product);
    const handleViewDetails = () => onViewDetails(product);
    const handleIncrease = () => onIncreaseQuantity(product);
    const handleDecrease = () => onDecreaseQuantity(product);

    return (
        <div className="card h-100">
            <img src={product.imageUrl} className="card-img-top" alt={product.name} style={{ height: '200px', objectFit: 'cover' }} />
            <div className="card-body d-flex flex-column">
                <h5 className="card-title">{product.name}</h5>
                <p className="card-text flex-grow-1">{product.description}</p>
                <p className="card-text fw-bold">{product.price} ₽</p>

                <div className="d-flex justify-content-between align-items-center mt-auto">
                    {/* Кнопка "Добавить в корзину" */}
                    <StandardButton
                        BGcolor="primary"
                        icon="basket-fill"
                        title="Добавить в корзину"
                        btnType="textButton"
                        onClick={handleAddToCart}
                        className="flex-grow-1 me-2"
                    />

                    {/* Кнопка "Посмотреть подробнее" */}
                    <StandardButton
                        BGcolor="info"
                        icon="eye-fill"
                        title="Посмотреть подробнее"
                        btnType="iconButton"
                        onClick={handleViewDetails}
                    />
                </div>

                <div className="d-flex justify-content-between align-items-center mt-2">
                    {/* Кнопка "-" */}
                    <StandardButton
                        BGcolor="secondary"
                        icon="dash-lg"
                        title="Уменьшить количество"
                        btnType="iconButton"
                        onClick={handleDecrease}
                    />

                    <span className="mx-2">Кол-во: 0</span> {/* Плейсхолдер, состояние будем управлять позже */}

                    {/* Кнопка "+" */}
                    <StandardButton
                        BGcolor="secondary"
                        icon="plus-lg"
                        title="Увеличить количество"
                        btnType="iconButton"
                        onClick={handleIncrease}
                    />
                </div>
            </div>
        </div>
    );
};

export default ProductCard;