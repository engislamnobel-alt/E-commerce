"use server"
import getMyToken from "@/utitlities/GetMyToken";

export default async function AllOrder() {
  const token = await getMyToken();

  if (!token) {
    throw new Error("Please login to be able see the Order");
  }

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/`, {
    method: "GET",
    headers: {
      token,
      "Content-Type": "application/json",
    },
  });

  const payload = await res.json();
  return payload;
}
