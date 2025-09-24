import React from "react";

import getProducts from "../../api/products.api";
import SingleProduct from "../_component/singleProduct/SingleProduct";
import { ProductType } from "@/types/Product.type";

export default async function Products() {
  const data = await getProducts();

  return (
    <div className="container w-[80%] mx-auto my-12">
      <div className="flex flex-wrap">
        {data.map((currentProduct: ProductType) => (
          <SingleProduct key={currentProduct.id} product={currentProduct} />
        ))}
      </div>
    </div>
  );
}
