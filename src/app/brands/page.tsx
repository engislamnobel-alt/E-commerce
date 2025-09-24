"use client";
import getBrandItem from "@/brand.Action/brand.Action";
import getCategoryList from "@/Category.Action/GetCategory";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import React, { useEffect, useState } from "react";

export default function Categories() {
  const [brandItem, setbrandItem] = useState([]);

  async function getBrand() {
    let res = await getBrandItem();
    console.log(res.data);
    setbrandItem(res.data);
  }

  useEffect(() => {
    getBrand();
  }, []);

  return (
    <>
      <h1 className="text-center text-amber-500 text-4xl gap-1.5 my-5 font-bold">
        All Brands
      </h1>
      <div className="flex flex-wrap  w-[90%] m-auto my-2 ">
        {brandItem.map((product:Brand) => (
          <div
            key={product._id}
            className=" w-full md:w-1/2 lg:w-1/3 xl:w-1/4  bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700  transition-transform duration-300 
            hover:scale-110 "
          >
            <Image
              width={500}
              height={500}
              className="rounded-t-lg object-cover"
              src={product.image}
              alt=""
            />

            <div className="p-5 ">
              <a href="#">
                <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  {product.name}
                </h5>
              </a>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
