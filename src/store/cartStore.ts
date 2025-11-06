import { CartStore } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";


const useCartStore = create<CartStore>()(
    persist((set) => ({
        items: [],
        emptyCart: () => set({ items: [] })
    }), {
        name: 'your-cart-storage'
    })
)

export default useCartStore