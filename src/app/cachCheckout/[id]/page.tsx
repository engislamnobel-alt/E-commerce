// "use client";
// import { Button } from "@/components/ui/button";
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import { Input } from "@/components/ui/input";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { useParams } from "next/navigation";
// import React from "react";
// import { useForm } from "react-hook-form";
// import { checkoutSchema, checkoutSchemaType } from "@/Schema/checkoutSchema";
// import onlinePayment from "@/checkoutAction/onlineCheckout.action";
// // import  PaymentUponReceipt  from '@/checkoutAction/cachCheckout.Action';

// export default function PaymentUponReceipt() {
//   const { id }: { id: string } = useParams();
//   console.log(id);


//   const form = useForm<checkoutSchemaType>({
//     defaultValues: {
//       details: "",
//       phone: "",
//       city: "",
//     },
//     resolver: zodResolver(checkoutSchema),
//   });

//   async function handelCheckout(values) {
//     console.log(values);

//     const res = await onlinePayment(id, "", values);

//     if(res.status === "success"){
//       window.location.href = res.session.url  
//     }
//   }

//   return (
//     <>
//       <div className="w-1/2 mx-auto my-12">
//         <h1 className="text-3xl text-center font-bold my-4">Checkout Now</h1>

//         <Form {...form}>
//           <form onSubmit={form.handleSubmit(handelCheckout)}>
//             <FormField
//               control={form.control}
//               name="details"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Details:</FormLabel>
//                   <FormControl>
//                     <Input type="text" {...field} />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />
//             <FormField
//               control={form.control}
//               name="phone"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Phone:</FormLabel>
//                   <FormControl>
//                     <Input type="tel" {...field} />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />
//             <FormField
//               control={form.control}
//               name="city"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>City:</FormLabel>
//                   <FormControl>
//                     <Input type="text" {...field} />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />
//             <Button className="mt-4 cursor-pointer w-full">pay Now</Button>
//           </form>
//         </Form>
//       </div>
//     </>
//   );
// }
