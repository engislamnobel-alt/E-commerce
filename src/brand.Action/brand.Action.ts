"use server"
import getMyToken from "@/utitlities/GetMyToken";

export default async function getBrandItem() {
  const token = await getMyToken();

  

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/brands`, {
    method: "GET",

  });

  const payload = await res.json();
  return payload;
}
