export default async function GetAllCategoies() {
  const responce = await fetch(
    `https://ecommerce.routemisr.com/api/v1/categories`
  );
  const data = await responce.json();

  return data;
}
