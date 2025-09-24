"use client";
import AddToWish from "@/app/wishList.action/AddToWishAction";
import { Button } from "@/components/ui/button";
import { CartContext } from "@/context/CartContext";
import React, { useContext } from "react";
import { toast } from "sonner";

export default function AddWish({ id }: { id: string }) {
  const context = useContext(CartContext);

  if (!context) throw new Error("Not EXist");

  const { numberOfCartItem, setnumberOfCartItem } = context;

  async function checkWishProduct(id: string) {
    const res = await AddToWish(id);
    console.log(res);

    if (res.status === "success") {
      toast.success(" 😍You added New wish", {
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
      
      // setnumberOfCartItem(numberOfCartItem + 1);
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
        onClick={() => checkWishProduct(id)}
        className="bg-amber-200 hover:bg-amber-400 cursor-pointer w-full"
      >
        <i className="text-2xl fa-solid fa-heart  text-white "></i>
      </Button>
      
    </>
  );
}

