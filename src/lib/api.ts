export type ApiProduct = {
  id: string;
  name: string;
  brand?: string;
  category: string;
  unit: string;
  price: number;
  mrp: number;
  rating: number;
  ratingCount: number;
  inStock: number;
  imageUrls: string[];
  description: string;
  nutrition?: Record<string, string>;
  tags?: string[];
};

export type ApiOrderStatus = 'PLACED' | 'PACKED' | 'OUT_FOR_DELIVERY' | 'DELIVERED';

export type ApiOrder = {
  id: string;
  userId: string;
  items: Array<{ productId: string; qty: number; price: number; name: string; imageUrl?: string }>;
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: ApiOrderStatus;
  createdAt: string;
  etaMinutes?: number;
  address: { line1: string; city: string; pincode: string; label?: string };
  paymentMethod: 'UPI' | 'CREDIT_CARD' | 'DEBIT_CARD' | 'COD';
};

