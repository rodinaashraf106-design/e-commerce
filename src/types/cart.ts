export interface CartProduct {
  _id: string;
  title: string;
  imageCover: string;
  quantity: number;
  category: { name: string };
}

export interface CartItem {
  _id: string;
  count: number;
  price: number;
  product: CartProduct;
}

export interface Cart {
  _id: string;
  totalCartPrice: number;
  products: CartItem[];
}
