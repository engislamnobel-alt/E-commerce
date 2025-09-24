import * as z from "zod";

export const checkoutSchema = z.object({

  details: z.string().nonempty("Details can't be empty"),
  phone: z.string().nonempty("Phone can't be empty").regex(/^01[1250][0-9]{8}$/, "Not valid phone number"),
  city: z.string().nonempty("City can't be empty"),

});

export type checkoutSchemaType = z.infer<typeof checkoutSchema>;
