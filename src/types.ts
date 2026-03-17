export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  image_url: string;
  verified: number;
  created_at: string;
}

export type Category = "Сүү" | "Бяслаг" | "Тараг" | "Цөцгийн тос" | "Зайрмаг" | "Бүгд";

export interface CartItem extends Product {
  quantity: number;
}
