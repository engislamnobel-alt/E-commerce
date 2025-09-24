"use server";

import getMyToken from "@/utitlities/GetMyToken";

export default async function ClearCartItem() {
  const token = await getMyToken();
  if (!token) throw new Error("login Frist");

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`, {
    method: "DELETE",
    headers: {
      token,
    },
  });

  const payload = res.json();
  return payload;
}
