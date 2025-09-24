"use client";
import getLogedUserCart from "@/CartActions/getLogedUserCart";
import { createContext, useEffect, useState, ReactNode } from "react";

// 1. Define type for CartContext
type CartContextType = {
  numberOfCartItem: number;
  setnumberOfCartItem: React.Dispatch<React.SetStateAction<number>>;
};

// 2. Create context with default value (null)
export const CartContext = createContext<CartContextType | undefined>(undefined);

// 3. Props type for provider
type CartContextProviderProps = {
  children: ReactNode;
};

// 4. Context Provider component
export default function CartContextProvider({ children }: CartContextProviderProps) {
  const [numberOfCartItem, setnumberOfCartItem] = useState<number>(0);

  async function getUsrCart() {
    try {
      const res = await getLogedUserCart();
      // console.log(res);

      if (res.status === "success") {
        // console.log(res.data.products);

        let sum = 0;
        res.data.products.forEach((product: { count: number }) => {
          sum += product.count;
        });

        setnumberOfCartItem(sum);
      }
    } catch {
      // console.log("not login");
    }
  }

  useEffect(() => {
    getUsrCart();
  }, []);

  return (
    <CartContext.Provider value={{ numberOfCartItem, setnumberOfCartItem }}>
      {children}
    </CartContext.Provider>
  );
}
  