import MainSlider from "./_component/MainSlider/MainSlider";
import CategorySlider from "@/components/CategorySlider/CategorySlider";
import SingleProduct from "./_component/singleProduct/SingleProduct";
import getProducts from "@/api/products.api";
import { ProductType } from "@/types/Product.type";

export default async function Home() {
  const data = await getProducts();

  return (
    <>
      <MainSlider />
      <CategorySlider />

      <div className="container w-[80%] mx-auto my-12">
        <div className="flex flex-wrap">
          {data.map((currentProduct: ProductType) => (
            <SingleProduct key={currentProduct.id} product={currentProduct} />
          ))}
        </div>
      </div>
    </>
  );
}
