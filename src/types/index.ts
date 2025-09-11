export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    inStock: boolean;
}

export interface ProductCardProps {
    product: Product;
    onButtonClick: (product: Product) => void;
    buttonText: string;
    buttonVariant: 'primary' | 'secondary';
}