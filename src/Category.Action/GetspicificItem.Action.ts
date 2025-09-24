"use server";
import getMyToken from "@/utitlities/GetMyToken";

export default async function getSpecificList(id: string) {
  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/categories/${id}`
  );

  console.log(res);
  
  const payload = await res.json();
  return payload;
}

// getSpecificList()
