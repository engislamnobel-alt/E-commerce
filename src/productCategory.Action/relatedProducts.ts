"use server";

export default async function getRelatedProducts(catId: string) {
  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/products?category[in]=${catId}`
  );

  const payload = res.json();
  return payload;
}
