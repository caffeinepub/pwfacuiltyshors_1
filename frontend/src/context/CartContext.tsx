import { createContext, useContext, useState, ReactNode } from 'react';

export type CartItemType = 'product' | 'note' | 'batch';

export interface CartItem {
  id: bigint;
  name: string;
  type: CartItemType;
  price: bigint;
}

interface CartContextValue {
  items: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: bigint, type: CartItemType) => void;
  clearCart: () => void;
  calculateTotal: () => bigint;
  isInCart: (id: bigint, type: CartItemType) => boolean;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = (item: CartItem) => {
    setItems((prev) => {
      const exists = prev.some((i) => i.id === item.id && i.type === item.type);
      if (exists) return prev;
      return [...prev, item];
    });
  };

  const removeFromCart = (id: bigint, type: CartItemType) => {
    setItems((prev) => prev.filter((i) => !(i.id === id && i.type === type)));
  };

  const clearCart = () => setItems([]);

  const calculateTotal = (): bigint => {
    return items.reduce((sum, item) => sum + item.price, BigInt(0));
  };

  const isInCart = (id: bigint, type: CartItemType): boolean => {
    return items.some((i) => i.id === id && i.type === type);
  };

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, clearCart, calculateTotal, isInCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
