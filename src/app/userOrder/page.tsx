"use client";
import React, { useEffect, useState } from "react";
import UserOrder from "@/order.Action/userOrder";
import { Button } from "@/components/ui/button";

export default function userOrder() {
  const [userId, setUserId] = useState("");

  async function getYourOrder() {
    const res = await UserOrder(userId);
    console.log(res);

    const { _id } = res;

    console.log(_id);

    setUserId(_id);
  }

  useEffect(() => {
    getYourOrder();
  }, []);

  return <>hello</>;
}
