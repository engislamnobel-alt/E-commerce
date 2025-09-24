"use client";

import getLogedUserWish from "@/wishLis.Action/getLogedWish";
import React, { useEffect, useState } from "react";
import RemoveWishItem from "../wishList.action/RemoveWish";
import { toast } from "sonner";
import AddBtn from "../_component/addBtn/AddBtn";

export default function WishList() {
  const [Wishproduct, setWishproduct] = useState([]);

  async function getUserWishList() {
    try {
      let res = await getLogedUserWish();
      console.log(res);

      if (res.status === "success") {
        setWishproduct(res.data);
      }
    } catch (err) {
      console.log(err);
    }
  }

  async function DeleteWishProduct(id: string) {
    const res = await RemoveWishItem(id);
    if (res.status === "success") {
      setWishproduct(res.data);
      toast.success("product deleted successfully", {
        position: "top-center",
        duration: 3000,
      });
    } else {
      toast.error("can't deleted this Product", {
        position: "top-center",
        duration: 3000,
      });
    }
  }

  useEffect(() => {
    getUserWishList();
  }, []);

  return (
    <>
      {Wishproduct.length > 0 ? (
        <div className="w-3/4 m-auto my-8  ">
          <h1 className="text-3xl text-start p-12 mb-4 bg-slate-300 text-gray-500 rounded-sm">
            My Wish list
          </h1>
          <div className="relative overflow-x-auto shadow-md sm:rounded-lg ">
            <table className="w-full text-sm text-left rtl:text-right  dark:text-gray-400">
              <tbody>
                {Wishproduct.map((product) => (
                  <div  key={product._id} className=" flex justify-between items-center p-4 mb-4 bg-gray-50">
                    <tr
                      key={product._id}
                      className="flex items-center bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600"
                    >
                      <td className="p-4">
                        <img
                          src={product.imageCover}
                          className="w-16 md:w-32 max-w-full max-h-full"
                          alt="Apple Watch"
                        />
                      </td>

                      <div className=" gap-2 flex flex-col  ">
                        <span className="font-bold text-2xl">
                          {product.category.name}
                        </span>
                        <span className="text-green-500">
                          {product.price} EGY
                        </span>
                        <span
                          onClick={() => DeleteWishProduct(product.id)}
                          className=" cursor-pointer text-red-600"
                        >
                          <i className="fa-solid fa-trash"></i>Remove
                        </span>
                      </div>
                    </tr>
                    <div>
                      <AddBtn id={product.id} />{" "}
                    </div>
                  </div>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="w-3/4 m-auto my-8 ">
      
          <h1 className="text-3xl text-start p-12 mb-4 bg-slate-300 text-gray-500 rounded-sm">
            My Wish list
          </h1>
        </div>
      )}
    </>
  );
}
