"use server";

import { checkoutSchemaType } from "@/Schema/checkoutSchema";
import getMyToken from "@/utitlities/GetMyToken";

export default async function onlinePayment(
  cartId: string,
  url= process.env.NEXTAUTH_URL,
  formValues: checkoutSchemaType
) {
  const token = await getMyToken();
  if (!token) throw new Error(" Login Frist");

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${url}`, {
    method: "POST",
    headers: {
      token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ shippingAddress: formValues }),
  });

  const payload = res.json();
  return payload;
}
