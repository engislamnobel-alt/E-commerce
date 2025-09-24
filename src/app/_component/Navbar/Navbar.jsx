"use client";

import Link from "next/link";
import React, { useContext } from "react";
import { signOut, useSession } from "next-auth/react";
import { CartContext } from "@/context/CartContext";

export default function Navbar() {
  const { data: session, status } = useSession();


   const context = useContext(CartContext);
  if (!context) throw new Error("Not EXist");
  const { numberOfCartItem } = context;

  function logout(){
    signOut({callbackUrl : "/Login"})
  }

  return (
    <nav className="bg-amber-500 text-white ">
      <div className="container w-full lg:w-[80%] mx-auto p-4  flex  flex-col gap-4 lg:flex-row justify-between items-center">
        <div className="left">
          <ul className="flex gap-2 lg:gap-6 items-center ">
            <li className="text-2xl flex">
              {" "}
              <Link href="/">
                {" "}
                <i className="fa-solid fa-cart-shopping"></i> FrechCart
              </Link>{" "}
            </li>
            <li>
              <Link href="/">Home</Link>
            </li>
            {session && (
              <li>
                <Link className="relative" href="/Cart">Cart {numberOfCartItem >0 ? <span className="absolute top-[-10px] end-[-10px] flex size-5 bg-white
                text-emerald-500 rounded-full justify-center items-center ">{numberOfCartItem}</span> :""} </Link>
              </li>
            )}
            <li>
              <Link href="/products">Products</Link>
            </li>

             {session && (
              <li>
                <Link href="/wishList">Wish List {numberOfCartItem >0 ?"" :""} </Link>
              </li>
            )}

            <li>
              <Link href="/Categories">Categoties</Link>
            </li>
            <li>
              <Link href="/brands">Brands</Link>
            </li>

            {session && (
              <li>
                <Link href="/AllOrder">All Order {numberOfCartItem >0 ? "" :""} </Link>
              </li>
            )}
          </ul>
        </div>

        <div className="right">
          <ul className="flex gap-4 ">
            {!session ? (
              <>
                <li>
                  <i className="fab fa-facebook"></i>
                </li>
                <li>
                  <i className="fab fa-twitter"></i>
                </li>
                <li>
                  <i className="fab fa-instagram"></i>
                </li>
                <li>
                  <i className="fab fa-tiktok"></i>
                </li>
                <li>
                  <i className="fab fa-linkedin"></i>
                </li>
                <li>
                  <Link href="/register">Register</Link>
                </li>
                <li>
                  <Link href="/Login" >Login</Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <span className="cursor-pointer" onClick={logout }>signout</span>
                </li>
                {session && <li>Hi {session?.user.name}</li>}
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
