import { Product } from "./marketplace-data";

export interface CartItem {
  product: Product;
  quantity: number;
}

const CART_STORAGE_KEY = "usememitti_cart_items";

let memoryCart: CartItem[] = [
  // Initial demo cart item
  {
    product: {
      id: "prod-1",
      name: "Neem Coated Urea (46% Nitrogen)",
      category: "FERTILIZERS",
      categoryLabel: "Nitrogen Fertilizer",
      price: 266,
      originalPrice: 300,
      unit: "45 kg Bag",
      rating: 4.9,
      reviewCount: 428,
      imageUrl: "https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&w=600&q=80",
      shortDescription: "High-grade neem-coated prilled urea for sustained nitrogen release.",
      fullDescription: "Neem Coated Urea is specially treated with neem oil to slow down nitrogen hydrolysis.",
      suitableForNutrients: ["nitrogen"],
      targetDeficiency: "Nitrogen (N) Deficiency",
      benefits: ["Slow release minimizes leaching", "Acts as natural pest inhibitor"],
      applicationDosage: "40-45 kg per acre in split doses.",
      composition: "Total Nitrogen (N): 46.0% min.",
      source: {
        type: "USEME_OWN",
        sellerName: "Gramology Agri Direct",
        badgeLabel: "Sold by Gramology",
        rating: 4.9,
        deliveryEstimate: "Next Day Delivery",
        verified: true,
      },
      inStock: true,
    },
    quantity: 2,
  },
];

const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((l) => l());
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(memoryCart));
    } catch {
      // Ignore
    }
  }
}

export function subscribeCart(callback: () => void): () => void {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

export function getCartItems(): CartItem[] {
  if (typeof window !== "undefined") {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        memoryCart = JSON.parse(stored);
      }
    } catch {
      // Keep memoryCart
    }
  }
  return memoryCart;
}

export function addToCart(product: Product, quantity = 1): void {
  const existing = memoryCart.find((i) => i.product.id === product.id);
  if (existing) {
    existing.quantity += quantity;
  } else {
    memoryCart.push({ product, quantity });
  }
  notifyListeners();
}

export function updateCartQuantity(productId: string, quantity: number): void {
  if (quantity <= 0) {
    removeFromCart(productId);
    return;
  }
  const item = memoryCart.find((i) => i.product.id === productId);
  if (item) {
    item.quantity = quantity;
    notifyListeners();
  }
}

export function removeFromCart(productId: string): void {
  memoryCart = memoryCart.filter((i) => i.product.id !== productId);
  notifyListeners();
}

export function clearCart(): void {
  memoryCart = [];
  notifyListeners();
}

export function getCartTotals(): {
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  itemCount: number;
} {
  const items = getCartItems();
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const deliveryFee = subtotal > 500 || subtotal === 0 ? 0 : 49;
  const discount = subtotal > 1000 ? 50 : 0;
  const total = Math.max(0, subtotal + deliveryFee - discount);

  return { subtotal, deliveryFee, discount, total, itemCount };
}
