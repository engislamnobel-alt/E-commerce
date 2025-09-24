import SelectedProduct from "@/api/selectedproduct";
import Details from "@/app/_component/Details/Details";
import SingleProduct from "@/app/_component/singleProduct/SingleProduct";
import getRelatedProducts from "@/productCategory.Action/relatedProducts";
import { ProductType } from "@/types/Product.type";
import React from "react";

export default async function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const data = await SelectedProduct(id);

  if (!data) return <h1>No Data Here</h1>;

  const RelatedProduct = await getRelatedProducts(data.category._id);
  console.log(RelatedProduct);

  return (
    <>
      <Details data={data} />
      <div className="container w-[80%] mx-auto my-12">
        <div className="flex flex-wrap">
          {RelatedProduct.data.map((currentProduct: ProductType) => (
            <SingleProduct key={currentProduct.id} product={currentProduct} />
          ))}
        </div>
      </div>
    </>
  );
}
