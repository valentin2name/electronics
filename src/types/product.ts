export interface Product {
    id: number,
    brand: string,
    model: string,
    price: number,
    img: string,
    category: string,
    rating: number
}

export interface ProductCardProps {
    prod: Product
}