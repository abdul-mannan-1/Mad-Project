import { createContext, useContext, useMemo, useState } from 'react';

import { medicines } from './data';

const PharmacyContext = createContext(null);

export function PharmacyProvider({ children }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => {
    const medicine = medicines.find((candidate) => candidate.id === item.medicineId);
    return total + (medicine?.price ?? 0) * item.quantity;
  }, 0);

  const value = useMemo(
    () => ({
      cart,
      orders,
      cartCount,
      cartTotal,
      addToCart: (medicineId) => {
        setCart((current) => {
          const existingItem = current.find((item) => item.medicineId === medicineId);
          if (existingItem) {
            return current.map((item) =>
              item.medicineId === medicineId ? { ...item, quantity: item.quantity + 1 } : item,
            );
          }
          return [...current, { medicineId, quantity: 1 }];
        });
      },
      setQuantity: (medicineId, quantity) => {
        setCart((current) =>
          quantity <= 0
            ? current.filter((item) => item.medicineId !== medicineId)
            : current.map((item) => (item.medicineId === medicineId ? { ...item, quantity } : item)),
        );
      },
      placeOrder: (customer) => {
        if (cart.length === 0) {
          return undefined;
        }
        const order = {
          id: `PO-${Date.now().toString().slice(-6)}`,
          createdAt: new Date().toISOString(),
          customer,
          items: cart.map((item) => ({ ...item })),
          total: cartTotal,
        };
        setOrders((current) => [order, ...current]);
        setCart([]);
        return order;
      },
    }),
    [cart, orders, cartCount, cartTotal],
  );

  return <PharmacyContext.Provider value={value}>{children}</PharmacyContext.Provider>;
}

export function usePharmacy() {
  const context = useContext(PharmacyContext);
  if (!context) {
    throw new Error('usePharmacy must be used within PharmacyProvider');
  }
  return context;
}
