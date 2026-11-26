export interface OrderItem {
  _id: string;
  count: number;
  price: number;
  product: {
    _id: string;
    title: string;
    imageCover: string;
  };
}

export interface Order {
  _id: string;
  id: number;
  totalOrderPrice: number;
  shippingPrice: number;
  paymentMethodType: string;
  isPaid: boolean;
  isDelivered: boolean;
  createdAt: string;
  shippingAddress?: {
    details: string;
    phone: string;
    city: string;
  };
  cartItems: OrderItem[];
}
