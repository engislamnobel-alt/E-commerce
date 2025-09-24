interface AllOrder {
  results: number;
  metadata: Metadata;
  data: Order[];
}

interface Metadata {
  currentPage: number;
  numberOfPages: number;
  limit: number;
  nextPage: number;
}

interface Order {
  shippingAddress?: ShippingAddress; // ممكن تكون موجودة أو مش موجودة
  taxPrice: number;
  shippingPrice: number;
  totalOrderPrice: number;
  paymentMethodType: "card" | "cash"; // ضيف methods لو فيه
  isPaid: boolean;
  isDelivered: boolean;
  _id: string;
  user: User;
  cartItems: CartItem[];
  paidAt?: string; // ممكن تكون موجودة أو لأ
  createdAt?: string;
  updatedAt?: string;
  id?: number; // أوقات بييجي رقم إضافي
}

interface ShippingAddress {
  details: string;
  phone: string;
  city: string;
}

interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string; // ساعات بيبقى موجود، ساعات لأ
}

interface CartItem {
  count: number;
  _id: string;
  product: Product;
  price: number;
}

interface Product {
  subcategory: SubCategory[];
  ratingsQuantity: number;
  _id: string;
  title: string;
  imageCover: string;
  category: Category;
  brand: Brand;
  ratingsAverage: number;
  id: string;
}

interface SubCategory {
  _id: string;
  name: string;
  slug: string;
  category: string;
}

interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

interface Brand {
  _id: string;
  name: string;
  slug: string;
  image: string;
}
