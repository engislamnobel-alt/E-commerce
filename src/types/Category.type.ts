// نوع الكاتيجوري الواحد
export type Category = {
  _id: string;
  name: string;
  slug: string;
  image: string;
  createdAt: string;
  updatedAt: string;
};

// نوع الميتاداتا
export type Metadata = {
  currentPage: number;
  numberOfPages: number;
  limit: number;
};

// نوع الريسبونس كله
export type CategoriesResponse = {
  results: number;
  metadata: Metadata;
  data: Category[];
};
