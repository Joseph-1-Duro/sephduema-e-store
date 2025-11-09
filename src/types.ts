export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    inStock: boolean;
    category: "jewelry" | "shoes" | "watches" | "clothing";
}

export interface CartItem {
    id: number;
    name: string;
    price: number
}

export type CartStore = {
    items: CartItem[];
    totalPrice?: number;
    totalItemQuantity?: number;
    emptyCart: () => void;
    addToCart: () => void;
}