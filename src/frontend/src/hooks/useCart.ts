import { useState } from 'react';
import { ProductSize, OrderedProduct } from '../backend';

export interface CartItem {
  productSize: ProductSize;
  quantity: number;
  price: number;
}

interface CartTotals {
  subtotal: number;
  discountAmount: number;
  shippingCost: number;
  totalCostIncludingShipping: number;
  totalQuantity: number;
}

const PRICES = {
  [ProductSize.small]: 450,
  [ProductSize.medium]: 800,
  [ProductSize.large]: 1400,
};

const SHIPPING_COST = 100;

export function useCart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (productSize: ProductSize, quantity: number) => {
    const price = PRICES[productSize];
    const newItem: CartItem = {
      productSize,
      quantity,
      price: price * quantity,
    };
    setCartItems((prev) => [...prev, newItem]);
  };

  const removeFromCart = (index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const calculateCartTotals = (isPromotionActive: boolean): CartTotals => {
    const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
    const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    
    // BOGO: buy 2 get 1 free - for every 3 items, subtract the cheapest item's price
    let discountAmount = 0;
    if (isPromotionActive && totalQuantity >= 2) {
      // Find the cheapest item in the cart
      const cheapestPrice = Math.min(...cartItems.map(item => {
        const unitPrice = PRICES[item.productSize];
        return unitPrice;
      }));
      discountAmount = cheapestPrice;
    }
    
    const totalCostIncludingShipping = subtotal + SHIPPING_COST;
    
    return {
      subtotal,
      discountAmount,
      shippingCost: SHIPPING_COST,
      totalCostIncludingShipping,
      totalQuantity,
    };
  };

  const getOrderedProducts = (): OrderedProduct[] => {
    return cartItems.map(item => ({
      productSize: item.productSize,
      quantity: BigInt(item.quantity),
    }));
  };

  return {
    cartItems,
    addToCart,
    removeFromCart,
    clearCart,
    calculateCartTotals,
    getOrderedProducts,
  };
}
