"use server"
import getMyToken from "@/utitlities/GetMyToken";

export default async function RemoveWishItem(id:string) {
  const token = await getMyToken();
  if (!token) throw new Error("please login frist");

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${id}`, {
    method: "DELETE",
    headers: {
      token,
      "Content-Type": "application/json",
    },
  });

  const payload = await res.json();
  return payload;
}
