"use client";
import ClearCartItem from "@/CartActions/ClearCartItem.action";
import getLogedUserCart from "@/CartActions/getLogedUserCart";
import RemoveCartItem from "@/CartActions/removeCartItem.action";
import updateCartQuintity from "@/CartActions/updateCartItem.action";
import PaymentUponReceipt from "@/checkoutAction/cachCheckout.Action";
import { Button } from "@/components/ui/button";
import { CartContext } from "@/context/CartContext";
import { cartProductType } from "@/types/cart.type";
import { Image } from "lucide-react";
import Link from "next/link";
import React, { useContext, useEffect, useState } from "react";
import { toast } from "sonner";
import AddBtn from "../_component/addBtn/AddBtn";

export default function Cart() {
  const [product, setProduct] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [removeDisable, setremoveDisable] = useState(false);
  const [updateDisable, setupdateDisable] = useState(false);
  const [loadingUpdate, setloadingUpdate] = useState(false);
  const [currentId, setcurrentId] = useState("");
  const { numberOfCartItem, setnumberOfCartItem } = useContext(CartContext);
  const [total, setTotal] = useState(0);
  const [cartId, setCartId] = useState("");

  async function getUserCart() {
    try {
      const res = await getLogedUserCart();
      console.log(res);
      if (res.status === "success") {
        setTotal(res.data.totalCartPrice);
        setProduct(res.data.products);
        setCartId(res.cartId);
        setIsLoading(false);
      }
    } catch (err) {
      console.log(err);
      setIsLoading(false);
    }
  }

  async function DeleteProduct(id: string) {
    setremoveDisable(true);
    setupdateDisable(true);
    const res = await RemoveCartItem(id);
    if (res.status === "success") {
      setProduct(res.data.products);
      toast.success("You deleted product successfuly ", {
        position: "top-center",
        duration: 2000,
      });
      let sum = 0;
      res.data.products.forEach((product: cartProductType | undefined) => {
        if (!product) throw new Error("Not Found");
        sum += product.count;
      });
      getUserCart();
      setnumberOfCartItem(sum);
      setremoveDisable(false);
      setupdateDisable(false);
    } else {
      toast.error("Can't deleted this item now ", {
        position: "top-center",
        duration: 2000,
      });
      setremoveDisable(false);
      setupdateDisable(false);
    }
  }

  async function updateProduct(id: string, count: string, sign: string) {
    setcurrentId(id);
    setloadingUpdate(true);
    setupdateDisable(true);
    setremoveDisable(true);
    const res = await updateCartQuintity(id, count);
    console.log(res);

    if (res.status === "success") {
      setProduct(res.data.products);
      toast.success("Quantity updated successfully", {
        position: "top-center",
        duration: 3000,
      });
      if (sign === "+") {
        setnumberOfCartItem(numberOfCartItem + 1);
      } else if (sign === "-") {
        setnumberOfCartItem(numberOfCartItem - 1);
      }
      getUserCart();
      setupdateDisable(false);
      setloadingUpdate(false);
      setremoveDisable(false);
    } else {
      toast.error("Can't update quantity", {
        position: "top-center",
        duration: 3000,
      });
      setupdateDisable(false);
      setloadingUpdate(false);
      setremoveDisable(false);
    }
  }

  async function clear() {
    const res = await ClearCartItem();
    if (res.message === "success") {
      getUserCart();
    }
  }

  useEffect(() => {
    getUserCart();
  }, []);

  if (isLoading) {
    return (
      <h1 className="text-center text-3xl font-bold my-12 text-slate-900">
        <div className="h-screen flex justify-center items-center ">
          <span className=" loader"></span>
        </div>
      </h1>
    );
  }

  return (
    <>
      {product.length > 0 ? (
        <div className="w-2/3 m-auto my-12">
          <div className="flex justify-end">
            <Button
              onClick={() => clear()}
              className="cursor-pointer text-black bg-amber-400 my-4 hover:bg-amber-500"
            >
              Clear Item Cart
            </Button>
          </div>
          <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
            <h1 className="text-center text-3xl font-bold text-slate-700 mb-6 my-4 ">
              <span className="border-2 p-2 rounded-2xl bg-amber-400 ">
                Total Cart Price : {total}
              </span>
            </h1>
            <table className="w-full text-sm text-left rtl:text-right  text-gray-500 dark:text-gray-400">
              <thead className="text-xs text-gray-700 uppercase bg-amber-300 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th scope="col" className="px-16 py-3">
                    Image
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Product
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Qty
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Price
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {product.map((product: cartProductType) => (
                  <tr
                    key={product._id}
                    className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600"
                  >
                    <td className="p-4">
                      <img
                        src={product.product.imageCover}
                        className="w-16 md:w-32 max-w-full max-h-full"
                        alt="Apple Watch"
                        width={500}
                        height={500}
                      />
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                      {product.product.title}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <button
                          onClick={() =>
                            updateProduct(
                              product.product.id,
                              `${product.count - 1}`,
                              "-"
                            )
                          }
                          disabled={updateDisable}
                          className="inline-flex items-center disabled:bg-slate-300 justify-center p-1 me-3 text-sm font-medium h-6 w-6 text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700"
                          type="button"
                        >
                          <span className="sr-only">Quantity button</span>
                          <svg
                            className="w-3 h-3"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 18 2"
                          >
                            <path
                              stroke="currentColor"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              stroke-width="2"
                              d="M1 1h16"
                            />
                          </svg>
                        </button>
                        <div>
                          {product.product.id === currentId ? (
                            loadingUpdate ? (
                              <i className="fas fa-spinner fa-spin"></i>
                            ) : (
                              <span>{product.count}</span>
                            )
                          ) : (
                            <span>{product.count}</span>
                          )}
                        </div>
                        <button
                          disabled={updateDisable}
                          onClick={() =>
                            updateProduct(
                              product.product.id,
                             `${product.count + 1}`,
                              "+"
                            )
                          }
                          className="inline-flex items-center disabled:bg-slate-300 justify-center h-6 w-6 p-1 ms-3 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700"
                          type="button"
                        >
                          <span className="sr-only">Quantity button</span>
                          <svg
                            className="w-3 h-3"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 18 18"
                          >
                            <path
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M9 1v16M1 9h16"
                            />
                          </svg>
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                      {product.price * product.count} EGP
                    </td>
                    <td className="px-6 py-4">
                      <button
                        disabled={removeDisable}
                        onClick={() => DeleteProduct(product.product.id)}
                        className="text-red-600 disabled:bg-slate-900 disabled:p-2 disabled:rounded-2xl disabled:text-white font-semibold cursor-pointer"
                      >
                        Remove <i className="fa-solid fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <Link href={`/checkout/${cartId}`}>
              <Button
                type="button"
                className="text-amber-950 bg-amber-300 hover:bg-amber-400 border border-gray-200 focus:ring-4 focus:outline-none focus:ring-gray-100 font-medium rounded-lg text-sm px-5 p-8 m-8 text-center inline-flex items-center dark:focus:ring-gray-800 dark:bg-white dark:border-gray-700 dark:text-gray-900 dark:hover:bg-gray-200 me-2 mb-2"
              >
                <svg
                  aria-hidden="true"
                  className="w-10 h-3 me-2 -ms-1"
                  viewBox="0 0 660 203"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M233.003 199.762L266.362 4.002H319.72L286.336 199.762H233.003V199.762ZM479.113 8.222C468.544 4.256 451.978 0 431.292 0C378.566 0 341.429 26.551 341.111 64.604C340.814 92.733 367.626 108.426 387.865 117.789C408.636 127.387 415.617 133.505 415.517 142.072C415.384 155.195 398.931 161.187 383.593 161.187C362.238 161.187 350.892 158.22 333.368 150.914L326.49 147.803L319.003 191.625C331.466 197.092 354.511 201.824 378.441 202.07C434.531 202.07 470.943 175.822 471.357 135.185C471.556 112.915 457.341 95.97 426.556 81.997C407.906 72.941 396.484 66.898 396.605 57.728C396.605 49.591 406.273 40.89 427.165 40.89C444.611 40.619 457.253 44.424 467.101 48.39L471.882 50.649L479.113 8.222V8.222ZM616.423 3.99899H575.193C562.421 3.99899 552.861 7.485 547.253 20.233L468.008 199.633H524.039C524.039 199.633 533.198 175.512 535.27 170.215C541.393 170.215 595.825 170.299 603.606 170.299C605.202 177.153 610.098 199.633 610.098 199.633H659.61L616.423 3.993V3.99899ZM551.006 130.409C555.42 119.13 572.266 75.685 572.266 75.685C571.952 76.206 576.647 64.351 579.34 57.001L582.946 73.879C582.946 73.879 593.163 120.608 595.299 130.406H551.006V130.409V130.409ZM187.706 3.99899L135.467 137.499L129.902 110.37C120.176 79.096 89.8774 45.213 56.0044 28.25L103.771 199.45L160.226 199.387L244.23 3.99699L187.706 3.996"
                    fill="#0E4595"
                  />
                  <path
                    d="M86.723 3.99219H0.682003L0 8.06519C66.939 24.2692 111.23 63.4282 129.62 110.485L110.911 20.5252C107.682 8.12918 98.314 4.42918 86.725 3.99718"
                    fill="#F2AE14"
                  />
                </svg>
                Pay with Visa
              </Button>
            </Link>

            <a href={"/"}>
              <Button
                onClick={() => PaymentUponReceipt(cartId)}
                className="text-amber-950 bg-amber-300 hover:bg-amber-400 border border-gray-200 focus:ring-4 focus:outline-none focus:ring-gray-100 font-medium rounded-lg text-sm px-5 p-8 m-8 text-center inline-flex items-center dark:focus:ring-gray-800 dark:bg-white dark:border-gray-700 dark:text-gray-900 dark:hover:bg-gray-200 me-2 mb-2"
              >
                Payment Upon Recipt
              </Button>
            </a>
          </div>
        </div>
      ) : (
        <div className="w-[80%] my-6 mx-auto bg-white border rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
          <h3 className="text-xl font-semibold mb-2">No Products Add Yet!</h3>
          <Link href="/products">
            <Button className="text-amber-600 hover:bg-amber-400 bg-amber-50 cursor-pointer w-full">
              Add to cart now
            </Button>
          </Link>
        </div>
      )}
    </>
  );
}
