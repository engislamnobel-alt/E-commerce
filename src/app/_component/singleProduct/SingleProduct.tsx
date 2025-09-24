import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import { ProductType } from "@/types/Product.type";
import AddBtn from "../addBtn/AddBtn";
import AddWish from "../addWishBtn/addWishBtn";

export default function SingleProduct({ product }: { product: ProductType }) {
  return (
    <>
      <div className="w-full md:w-1/2 lg:w-1/3 xl:w-1/4">
        <div className="product p-4">
          <Card className=" gap-2 p-2 shadow-2xl shadow-amber-50   transition-transform duration-300 
            hover:scale-110 ">
            <a href={`/products/${product.id}`}>
              <CardHeader>
                <CardTitle>
                  <Image
                    src={product.imageCover}
                    alt=""
                    width={500}
                    height={500}
                  />
                </CardTitle>
                <CardDescription className="text-emerald-400">
                  {product.category.name}
                </CardDescription>
              </CardHeader>
              <CardContent className="font-bold ">
                <p className="line-clamp-1">{product.title}</p>
              </CardContent>
              <CardFooter>
                <div className="flex justify-between w-full">
                  <span>{product.price} EGP</span>
                  <span>
                    {product.ratingsAverage}{" "}
                    <i className="fa fa-star text-yellow-500 "></i>
                  </span>
                </div>
              </CardFooter>
            </a>
            <div className="flex">
              <div className="w-3/4">
                <AddBtn id={product.id} />
              </div>
              <div className="bg-amber-50 w-1/4">
                <AddWish id={product.id}/>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
