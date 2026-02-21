import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X, ShoppingCart } from 'lucide-react';
import { ProductSize } from '../backend';
import { CartItem } from '../hooks/useCart';

interface CartDisplayProps {
  cartItems: CartItem[];
  onRemoveItem: (index: number) => void;
}

const SIZE_LABELS = {
  [ProductSize.small]: '100ml',
  [ProductSize.medium]: '350ml',
  [ProductSize.large]: '500ml',
};

export function CartDisplay({ cartItems, onRemoveItem }: CartDisplayProps) {
  if (cartItems.length === 0) {
    return (
      <Card className="border-2 border-gold-dark/40 vintage-frame">
        <CardHeader>
          <CardTitle className="font-display text-2xl text-brown-dark flex items-center gap-2">
            <ShoppingCart className="h-6 w-6" />
            Your Cart
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 space-y-4">
            <div className="flex justify-center">
              <img 
                src="/assets/generated/lotus-icon.dim_150x150.png" 
                alt="" 
                className="h-16 w-16 object-contain opacity-50"
              />
            </div>
            <p className="text-brown-dark/60">Your cart is empty</p>
            <p className="text-sm text-brown-dark/50">Add items to your cart to continue</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-2 border-gold-dark/40 vintage-frame">
      <CardHeader>
        <CardTitle className="font-display text-2xl text-brown-dark flex items-center gap-2">
          <ShoppingCart className="h-6 w-6" />
          Your Cart ({cartItems.length} {cartItems.length === 1 ? 'item' : 'items'})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {cartItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-cream-dark/30 rounded-lg border border-gold-dark/30"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <img 
                    src="/assets/generated/lotus-icon.dim_150x150.png" 
                    alt="" 
                    className="h-4 w-4 object-contain"
                  />
                  <span className="font-semibold text-brown-dark">
                    Kesh Amrit ayurvedic hair oil {SIZE_LABELS[item.productSize]}
                  </span>
                </div>
                <div className="text-sm text-brown-dark/70">
                  Quantity: {item.quantity}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-bold text-gold-dark">₹{item.price}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onRemoveItem(index)}
                  className="h-8 w-8 text-brown-dark/60 hover:text-brown-dark hover:bg-brown-dark/10"
                  aria-label={`Remove Kesh Amrit ${SIZE_LABELS[item.productSize]} from cart`}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
