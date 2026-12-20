import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface BagItem {
  productId: string;
  slug: string;
  name: string;
  primaryImage: string;
  variantId: string;
  variantLabel: string;
  pricePaise: number | null;
  quantity: number;
  maxStock: number;
}

export interface WishlistItem {
  productId: string;
  slug: string;
  name: string;
  primaryImage: string;
}

interface BagState {
  items: BagItem[];
  wishlist: WishlistItem[];
  isBagOpen: boolean;
  isWishlistOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  openWishlist: () => void;
  closeWishlist: () => void;
  addItem: (item: Omit<BagItem, 'quantity'>, quantity?: number) => void;
  removeItem: (productId: string, variantId: string) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  clearBag: () => void;
  toggleWishlist: (item: WishlistItem) => void;
  isInWishlist: (productId: string) => boolean;
}

export const useBagStore = create<BagState>()(
  persist(
    (set, get) => ({
      items: [],
      wishlist: [],
      isBagOpen: false,
      isWishlistOpen: false,
      openBag: () => set({ isBagOpen: true, isWishlistOpen: false }),
      closeBag: () => set({ isBagOpen: false }),
      openWishlist: () => set({ isWishlistOpen: true, isBagOpen: false }),
      closeWishlist: () => set({ isWishlistOpen: false }),
      addItem: (item, quantity = 1) =>
        set((state) => {
          if (item.maxStock <= 0) return state;
          const existing = state.items.find(
            (i) => i.productId === item.productId && i.variantId === item.variantId
          );
          if (existing) {
            const nextQty = Math.min(existing.quantity + quantity, item.maxStock);
            return {
              items: state.items.map((i) =>
                i.productId === item.productId && i.variantId === item.variantId
                  ? { ...item, quantity: nextQty }
                  : i
              ),
              isBagOpen: true, isWishlistOpen: false,
            };
          }
          return {
            items: [...state.items, { ...item, quantity: Math.min(item.maxStock, Math.max(1, quantity)) }],
            isBagOpen: true, isWishlistOpen: false,
          };
        }),
      removeItem: (productId, variantId) =>
        set((state) => ({
          items: state.items.filter((i) => !(i.productId === productId && i.variantId === variantId)),
        })),
      updateQuantity: (productId, variantId, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return {
              items: state.items.filter((i) => !(i.productId === productId && i.variantId === variantId)),
            };
          }
          return {
            items: state.items.map((i) =>
              i.productId === productId && i.variantId === variantId
                ? { ...i, quantity: Math.min(quantity, i.maxStock) }
                : i
            ),
          };
        }),
      clearBag: () => set({ items: [] }),
      toggleWishlist: (item) =>
        set((state) => {
          const exists = state.wishlist.some((w) => w.productId === item.productId);
          return {
            wishlist: exists
              ? state.wishlist.filter((w) => w.productId !== item.productId)
              : [...state.wishlist, item],
          };
        }),
      isInWishlist: (productId) => get().wishlist.some((w) => w.productId === productId),
    }),
    {
      name: 'dada-perfume-bag-v1',
      partialize: (state) => ({ items: state.items, wishlist: state.wishlist }),
    }
  )
);
