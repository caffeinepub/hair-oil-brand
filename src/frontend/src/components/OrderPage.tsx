import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, ShoppingCart, Gift, Package, Truck, Plus, Smartphone, Copy, Check, ExternalLink } from 'lucide-react';
import { useAddOrder } from '../hooks/useOrders';
import { useBOGOStatus } from '../hooks/useBOGOStatus';
import { useCart } from '../hooks/useCart';
import { ProductSize } from '../backend';
import { OrderConfirmation } from './OrderConfirmation';
import { CartDisplay } from './CartDisplay';
import { toast } from 'sonner';

export function OrderPage() {
  const [customerName, setCustomerName] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [productSize, setProductSize] = useState<ProductSize>(ProductSize.medium);
  const [quantity, setQuantity] = useState(1);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [orderId, setOrderId] = useState<bigint | null>(null);
  const [copiedUPI, setCopiedUPI] = useState(false);

  const { mutate: addOrder, isPending } = useAddOrder();
  const { data: bogoStatus } = useBOGOStatus();
  const { cartItems, addToCart, removeFromCart, clearCart, calculateCartTotals, getOrderedProducts } = useCart();

  const prices = {
    [ProductSize.small]: 450,
    [ProductSize.medium]: 800,
    [ProductSize.large]: 1400,
  };

  const isPromotionActive = !!(bogoStatus && bogoStatus.remaining > 0);
  const cartTotals = calculateCartTotals(isPromotionActive);

  const upiId = 'keshamrit@paytm';

  const handleCopyUPI = () => {
    navigator.clipboard.writeText(upiId);
    setCopiedUPI(true);
    toast.success('UPI ID copied to clipboard');
    setTimeout(() => setCopiedUPI(false), 2000);
  };

  const handlePaytmDeepLink = () => {
    const amount = cartTotals.totalCostIncludingShipping;
    const paytmUrl = `paytmmp://pay?pa=${upiId}&pn=Kesh%20Amrit&am=${amount}&cu=INR`;
    window.location.href = paytmUrl;
  };

  const handleAddToCart = () => {
    if (quantity < 1) {
      toast.error('Please select a valid quantity');
      return;
    }
    
    addToCart(productSize, quantity);
    toast.success(`Added ${quantity} × ${productSize} to cart`);
    
    // Reset selections
    setProductSize(ProductSize.medium);
    setQuantity(1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (cartItems.length === 0) {
      toast.error('Please add items to your cart');
      return;
    }
    
    if (!agreedToTerms) {
      toast.error('Please agree to the terms and conditions');
      return;
    }

    const orderedProducts = getOrderedProducts();

    addOrder(
      {
        customerName,
        customerAddress,
        contactNumber,
        orderedProducts,
      },
      {
        onSuccess: (newOrderId) => {
          setOrderId(newOrderId);
          clearCart();
          toast.success('Order placed successfully!');
        },
        onError: (error) => {
          toast.error('Failed to place order. Please try again.');
          console.error('Order error:', error);
        },
      }
    );
  };

  if (orderId !== null) {
    return (
      <OrderConfirmation
        orderId={orderId}
        customerName={customerName}
        customerAddress={customerAddress}
        contactNumber={contactNumber}
      />
    );
  }

  return (
    <div className="min-h-screen bg-cream py-12 px-4">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center mb-12 space-y-4">
          <div className="flex justify-center mb-6">
            <img 
              src="/assets/generated/lotus-icon.dim_150x150.png" 
              alt="" 
              className="h-16 w-16 object-contain"
            />
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-brown-dark">
            Place Your Order
          </h1>
          <p className="text-lg text-brown-dark/80">
            Experience the authentic Kesh Amrit formula
          </p>
        </div>

        {bogoStatus && bogoStatus.remaining > 0 && (
          <div className="mb-8 max-w-2xl mx-auto">
            <Card className="border-2 border-gold-dark bg-gradient-to-r from-gold/20 to-gold-dark/20">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <Gift className="h-12 w-12 text-gold-dark flex-shrink-0" />
                  <div>
                    <h3 className="font-display text-2xl font-bold text-brown-dark mb-2">
                      Buy 2 Get 1 Free! 🎉
                    </h3>
                    <p className="text-brown-dark/80">
                      Limited offer for first {Number(bogoStatus.bogoLimit)} orders. 
                      Only <span className="font-bold text-gold-dark">{Number(bogoStatus.remaining)} spots left!</span>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Product Selection & Cart */}
          <div className="space-y-6">
            <Card className="border-2 border-gold-dark/40 vintage-frame">
              <CardHeader>
                <CardTitle className="font-display text-2xl text-brown-dark">Select Product</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="rounded-xl overflow-hidden shadow-vintage">
                  <img 
                    src="/assets/IMG-20260221-WA0004(1)(1)(1)-2.jpg" 
                    alt="Kesh Amrit authentic product bottle with amber glass, golden cap, complete label showing logo, benefits, and natural ingredients" 
                    className="w-full h-auto object-cover"
                  />
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="size" className="text-base font-semibold text-brown-dark mb-2 block">
                      Select Size
                    </Label>
                    <Select value={productSize} onValueChange={(value) => setProductSize(value as ProductSize)}>
                      <SelectTrigger id="size" className="border-2 border-gold-dark/30">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={ProductSize.small}>
                          <div className="flex items-center justify-between w-full">
                            <span>Small (100ml)</span>
                            <span className="ml-4 font-semibold">₹{prices[ProductSize.small]}</span>
                          </div>
                        </SelectItem>
                        <SelectItem value={ProductSize.medium}>
                          <div className="flex items-center justify-between w-full">
                            <span>Medium (350ml)</span>
                            <span className="ml-4 font-semibold">₹{prices[ProductSize.medium]}</span>
                          </div>
                        </SelectItem>
                        <SelectItem value={ProductSize.large}>
                          <div className="flex items-center justify-between w-full">
                            <span>Large (500ml)</span>
                            <span className="ml-4 font-semibold">₹{prices[ProductSize.large]}</span>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="quantity" className="text-base font-semibold text-brown-dark mb-2 block">
                      Quantity
                    </Label>
                    <div className="flex items-center gap-4">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="border-2 border-gold-dark/30"
                      >
                        -
                      </Button>
                      <Input
                        id="quantity"
                        type="number"
                        min="1"
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                        className="text-center border-2 border-gold-dark/30"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => setQuantity(quantity + 1)}
                        className="border-2 border-gold-dark/30"
                      >
                        +
                      </Button>
                    </div>
                  </div>

                  <Button
                    type="button"
                    onClick={handleAddToCart}
                    className="w-full bg-gold-dark hover:bg-gold text-brown-dark border-2 border-brown-dark/20"
                    size="lg"
                  >
                    <Plus className="mr-2 h-5 w-5" />
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>

            <CartDisplay cartItems={cartItems} onRemoveItem={removeFromCart} />

            {cartItems.length > 0 && (
              <Card className="border-2 border-gold-dark/40 vintage-frame">
                <CardHeader>
                  <CardTitle className="font-display text-2xl text-brown-dark">Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between text-brown-dark/80">
                    <span>Subtotal ({cartTotals.totalQuantity} items)</span>
                    <span className="font-semibold">₹{cartTotals.subtotal}</span>
                  </div>
                  {isPromotionActive && cartTotals.totalQuantity >= 2 && (
                    <div className="flex justify-between text-green-dark">
                      <span className="flex items-center gap-2">
                        <Gift className="h-4 w-4" />
                        Buy 2 Get 1 Free
                      </span>
                      <span className="font-semibold">+1 bottle</span>
                    </div>
                  )}
                  <div className="flex justify-between text-brown-dark/80">
                    <span className="flex items-center gap-2">
                      <Truck className="h-4 w-4" />
                      Shipping
                    </span>
                    <span className="font-semibold">₹{cartTotals.shippingCost}</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold text-brown-dark pt-3 border-t-2 border-gold-dark/30">
                    <span>Total</span>
                    <span className="text-gold-dark">₹{cartTotals.totalCostIncludingShipping}</span>
                  </div>
                  {isPromotionActive && cartTotals.totalQuantity >= 2 && (
                    <div className="flex justify-between text-sm text-green-dark">
                      <span>You receive</span>
                      <span className="font-semibold">{cartTotals.totalQuantity + 1} bottles</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Order Form */}
          <div className="space-y-6">
            <Card className="border-2 border-gold-dark/40 vintage-frame">
              <CardHeader>
                <CardTitle className="font-display text-2xl text-brown-dark">Contact Details</CardTitle>
                <CardDescription>Please provide your delivery information</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-base font-semibold text-brown-dark">
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      required
                      placeholder="Enter your full name"
                      className="border-2 border-gold-dark/30"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact" className="text-base font-semibold text-brown-dark">
                      Contact Number *
                    </Label>
                    <Input
                      id="contact"
                      type="tel"
                      value={contactNumber}
                      onChange={(e) => setContactNumber(e.target.value)}
                      required
                      placeholder="Enter your contact number"
                      className="border-2 border-gold-dark/30"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address" className="text-base font-semibold text-brown-dark">
                      Delivery Address *
                    </Label>
                    <Textarea
                      id="address"
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      required
                      placeholder="Enter your complete delivery address"
                      rows={4}
                      className="border-2 border-gold-dark/30"
                    />
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <Smartphone className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-blue-900">
                      <p className="font-semibold mb-1">Payment via Paytm UPI</p>
                      <p className="mb-3">Complete your payment using Paytm UPI after placing the order</p>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 p-2 bg-white rounded border border-blue-200">
                          <span className="font-mono text-sm flex-1">{upiId}</span>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={handleCopyUPI}
                            className="flex-shrink-0"
                          >
                            {copiedUPI ? (
                              <>
                                <Check className="h-4 w-4 mr-1" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="h-4 w-4 mr-1" />
                                Copy
                              </>
                            )}
                          </Button>
                        </div>
                        <Button
                          type="button"
                          onClick={handlePaytmDeepLink}
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                        >
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Pay with Paytm
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-green-light/20 rounded-lg border border-green-dark/30">
                    <Package className="h-5 w-5 text-green-dark mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-green-dark">
                      <p className="font-semibold mb-1">Delivery Information</p>
                      <p>Expected delivery: 1-3 business days</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="terms"
                      checked={agreedToTerms}
                      onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
                      className="mt-1"
                    />
                    <Label htmlFor="terms" className="text-sm text-brown-dark/80 cursor-pointer">
                      I agree to the terms and conditions and confirm that the information provided is accurate
                    </Label>
                  </div>

                  <Button
                    type="submit"
                    disabled={isPending || !agreedToTerms || cartItems.length === 0}
                    className="w-full bg-gold-dark hover:bg-gold text-brown-dark border-2 border-brown-dark/20 text-lg py-6"
                    size="lg"
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Placing Order...
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="mr-2 h-5 w-5" />
                        Place Order
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
