import { create } from 'zustand';

export const useStore = create((set) => ({
  user: null,
  cart: [],
  login: (userData) => set({ user: userData }),
  logout: () => set({ user: null, cart: [] }),
  addToCart: (item) => set((state) => ({ cart: [...state.cart, item] })),
  removeFromCart: (index) => set((state) => {
    const newCart = [...state.cart];
    newCart.splice(index, 1);
    return { cart: newCart };
  }),
  clearCart: () => set({ cart: [] }),
}));
