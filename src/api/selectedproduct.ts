export default async function SelectedProduct(id:string) {

  const responce = await fetch(
    `https://ecommerce.routemisr.com/api/v1/products/${id}`
  );
  const { data } = await responce.json();

  return data;
}
