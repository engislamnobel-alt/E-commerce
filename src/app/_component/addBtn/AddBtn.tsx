"use client";
import AddToCart from "@/CartActions/addToCartAction";
import { Button } from "@/components/ui/button";
import { CartContext } from "@/context/CartContext";
import React, { useContext } from "react";
import { toast } from "sonner";

export default function AddBtn({ id }: { id: string }) {
  const context = useContext(CartContext);

  if (!context) throw new Error("Not EXist");

  const { numberOfCartItem, setnumberOfCartItem } = context;

  async function checkProduct(id: string) {
    const res = await AddToCart(id);
    console.log(res);

    if (res.status === "success") {
      toast.success("🛒 You added Product", {
        position: "top-right",
        duration: 2000,
        style: {
          background: "#FFB900", 
          color: "#fff",
          fontSize: "14px",
          borderRadius: "12px",
          padding: "12px 20px",
        },
      });
      setnumberOfCartItem(numberOfCartItem + 1);
    } else {
      toast.error(res.message, {
        position: "top-center",
        duration: 2000,
      });
    }
  }

  return (
    <>
      <Button
        onClick={() => checkProduct(id)}
        className="text-amber-600 hover:bg-amber-400 bg-amber-50 cursor-pointer w-full"
      >
        Add to Cart
      </Button>
    </>
  );
}
