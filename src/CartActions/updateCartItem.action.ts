"use server";

import getMyToken from "@/utitlities/GetMyToken";

export default async function updateCartQuintity(id: string, count: string) {
  const token = await getMyToken();
  if (!token) throw new Error(" Login first , please");

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${id}`, {
    method: "PUT",
    headers: {
      token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ count }),
  });

  const payload = await res.json()
    return payload
  
}
