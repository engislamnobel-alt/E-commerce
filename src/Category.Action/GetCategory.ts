"use server"

export default async function getCategoryList() {


  let res = await fetch(`https://ecommerce.routemisr.com/api/v1/categories`, {
    method: "GET",
 
  });

  const payload = await res.json();
  return payload;
}
