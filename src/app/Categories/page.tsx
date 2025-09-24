"use client";
import getCategoryList from "@/Category.Action/GetCategory";
import getSpecificList from "@/Category.Action/GetspicificItem.Action";
import { CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CategoriesResponse, Category } from "@/types/Category.type";
import Image from "next/image";
import React, { useEffect, useState } from "react";

export default function Categories() {
  const [categoryItem, setcategoryItem] = useState<Category[]>([]);

  async function getCategoryItem() {
    let res: CategoriesResponse = await getCategoryList();
    console.log(res.data);

    let idsArray = res.data.map((item) => item._id);
    console.log(idsArray);

    setcategoryItem(res.data);
  }

  useEffect(() => {
    getCategoryItem();
  }, []);

  return (
    <>
      <div className="flex flex-wrap my-4  w-[90%] m-auto ">
        {categoryItem.map((product) => (
          <div
            key={product._id}
            className=" w-full md:w-1/2 lg:w-1/3 xl:w-1/4 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700"
          >
            <CardHeader>
              <CardTitle>
                <Image
                  src={product.image}
                  alt={product.name}
                  width={500}
                  height={500}
                  className=" w-full h-[300px] object-cover"
                />
              </CardTitle>

              <CardFooter className="text-emerald-400">
                {product.name}
              </CardFooter>
            </CardHeader>
          </div>
        ))}
      </div>
    </>
  );
}
