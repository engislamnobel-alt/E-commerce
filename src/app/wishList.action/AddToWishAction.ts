"use server";
import getMyToken from "@/utitlities/GetMyToken";

export default async function AddToWish(id: string) {
  try {
    const token = await getMyToken();

    if (!token) {
      throw new Error("plese login to be able to add wishlist ");
    }

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist`, {
      method: "POST",
      headers: {
        token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ productId: id }),
    });

    const payload = await res.json();
    return payload;
  } catch (err ) {
    return err;
  }
}
