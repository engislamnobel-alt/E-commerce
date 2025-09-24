"use server";

import getMyToken from "@/utitlities/GetMyToken";

export default async function PaymentUponReceipt(
  cartId: string,
) {
  const token = await getMyToken();
  if (!token) throw new Error(" Login Frist");

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/${cartId}`, {
    method: "POST",
    headers: {
      token,
      "Content-Type": "application/json",
    },
  });

  const payload = res.json();
  return payload;
}
