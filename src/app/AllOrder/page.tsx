"use client";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import AllOrder from "@/order.Action/AllOrder";

export default function allOrder() {
  const [order, setOrder] = useState([]);

  async function getUserOrder() {
    const res = await AllOrder();
    console.log(res.data);
    setOrder(res.data);
    // console.log(setOrder);
  }

  useEffect(() => {
    getUserOrder();
  }, []);

  return (
    <>
      <div className="flex flex-wrap m-4 contain-[80%]   ">
        {order.map((product:Order) => (
          <div className="w-full md:w-1/2 lg:w-1/3 xl:w-1/4 contain-content m-auto my-3  ">
            <div
              key={product.id}
              className=" p-2 bg-amber-300 border border-gray-200 rounded-lg shadow-sm sm:p-8 dark:bg-gray-800 dark:border-gray-700"
            >
              <div className="flex items-center justify-between mb-4">
                <a
                  href="#"
                  className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-500"
                >
                  {/* <SingleOrder key={order.id} order={order} /> */}
                </a>
              </div>
              <div className="flow-root">
                <ul
                  role="list"
                  className="divide-y divide-gray-200 dark:divide-gray-700"
                >
                  <li className="py-3 sm:py-4">
                    <div className="flex items-center">
                      <div className="shrink-0">
                        {/* <img className="w-8 h-8 rounded-full" src="/docs/images/people/profile-picture-1.jpg" alt="Neil image"> */}
                      </div>
                      <div className="flex-1 min-w-0 ms-4">
                        <p className="text-2xl font-medium text-gray-900 truncate dark:text-white">
                          Name : {product.user.name}
                        </p>
                        <p className="text-sm text-gray-500 truncate dark:text-gray-400">
                          Email :{product.user.email}
                        </p>
                        <p className="text-sm text-gray-500 truncate dark:text-gray-400">
                          Phone :{product.user.phone}
                        </p>
                      </div>
                      <div className="inline-flex items-center text-base font-semibold text-gray-900 dark:text-white">
                        {product.totalOrderPrice} EGP
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
              {/* <SingleOrder key={order.id} order={order} /> */}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
