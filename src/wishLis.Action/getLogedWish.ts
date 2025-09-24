"use server"
import getMyToken from "@/utitlities/GetMyToken";

export default async function getLogedUserWish() {
  const token = await getMyToken();

  if (!token) {
    throw new Error("Please login to be able add to wishlist");
  }

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist`, {
    method: "GET",
    headers: {
      token,
      "Content-Type": "application/json",
    },
  });

  const payload = await res.json();
  return payload;
}
