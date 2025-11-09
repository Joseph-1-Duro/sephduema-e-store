import { Product } from "@/types"
import { products } from "./product"

export const getAllProducts = (): Product[] => {
    return products
}