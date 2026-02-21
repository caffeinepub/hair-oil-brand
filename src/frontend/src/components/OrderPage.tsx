import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, ShoppingCart, Gift, Package, Truck, IndianRupee, CheckCircle2, Smartphone, Copy, Check, ExternalLink } from 'lucide-react';
import { useAddOrder } from '../hooks/useOrders';
import { useBOGOStatus } from '../hooks/useBOGOStatus';
import { ProductSize } from '../backend';
import { OrderConfirmation } from './OrderConfirmation';
import { toast } from 'sonner';

interface OrderDetails {
  orderId: bigint;
  customerName: string;
  contactNumber: string;
  customerAddress: string;
  productSize: string;
  quantity: number;
  totalPrice: number;
  shippingCost: number;
  totalCostIncludingShipping: number;
  isPromotion: boolean;
}

export function OrderPage() {
  const [selectedSize, setSelectedSize] = useState<ProductSize | ''>('');
  const [selectedQuantity, setSelectedQuantity] = useState<number>(1);
  const [customerName, setCustomerName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const [copiedUPI, setCopiedUPI] = useState(false);
  const [orderDetails, setOrderDetails] = useState<OrderDetails | null>(null);

  const { mutate: submitOrder, isPending } = useAddOrder();
  const { data: bogoStatus } = useBOGOStatus();

  const prices = {
    [ProductSize.small]: 450,
    [ProductSize.medium]: 800,
    [ProductSize.large]: 1400,
  };

  const sizeLabels = {
    [ProductSize.small]: '100ml',
    [ProductSize.medium]: '200ml',
    [ProductSize.large]: '500ml',
  };

  const SHIPPING_COST = 100;
  const selectedPrice = selectedSize ? prices[selectedSize] : 0;
  const subtotal = selectedPrice * selectedQuantity;
  const totalWithShipping = subtotal + SHIPPING_COST;
  const isPromotionActive = bogoStatus && bogoStatus.remaining > 0n;
  const qualifiesForPromotion = isPromotionActive && selectedQuantity >= 2;

  const handleCopyUPI = () => {
    navigator.clipboard.writeText('Keshamit@ptaxis');
    setCopiedUPI(true);
    toast.success('UPI ID copied to clipboard!');
    setTimeout(() => setCopiedUPI(false), 2000);
  };

  const handlePaytmDeepLink = () => {
    const upiId = 'Keshamit@ptaxis';
    const amount = totalWithShipping;
    const name = 'Kesh Amrit';
    
    // Paytm UPI deep link format
    const paytmUrl = `paytmmp://pay?pa=${upiId}&pn=${encodeURIComponent(name)}&am=${amount}&cu=INR`;
    
    // Try to open Paytm app
    window.location.href = paytmUrl;
    
    // Fallback to UPI intent after a short delay if app doesn't open
    setTimeout(() => {
      const upiIntent = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(name)}&am=${amount}&cu=INR`;
      window.location.href = upiIntent;
    }, 1000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedSize || !customerName || !contactNumber || !customerAddress) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (!paymentConfirmed) {
      toast.error('Please confirm payment completion');
      return;
    }

    submitOrder(
      {
        customerName,
        customerAddress,
        contactNumber,
        productSize: selectedSize,
        quantity: BigInt(selectedQuantity),
      },
      {
        onSuccess: (newOrderId) => {
          // Calculate the actual quantity received (with promotion bonus if applicable)
          const actualQuantity = qualifiesForPromotion ? selectedQuantity + 1 : selectedQuantity;
          
          setOrderDetails({
            orderId: newOrderId,
            customerName,
            contactNumber,
            customerAddress,
            productSize: sizeLabels[selectedSize],
            quantity: actualQuantity,
            totalPrice: subtotal,
            shippingCost: SHIPPING_COST,
            totalCostIncludingShipping: totalWithShipping,
            isPromotion: !!qualifiesForPromotion,
          });
          toast.success('Order placed successfully!');
        },
        onError: (error) => {
          toast.error('Failed to place order. Please try again.');
          console.error('Order submission error:', error);
        },
      }
    );
  };

  if (orderDetails !== null) {
    return <OrderConfirmation {...orderDetails} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-cream via-cream-dark/30 to-cream py-12 md:py-20">
      {/* Decorative Elements */}
      <div className="absolute top-12 left-12 w-20 h-20 opacity-10">
        <img 
          src="/assets/generated/lotus-icon.dim_150x150.png" 
          alt="" 
          className="w-full h-full object-contain"
        />
      </div>
      <div className="absolute bottom-12 right-12 w-20 h-20 opacity-10">
        <img 
          src="/assets/generated/lotus-icon.dim_150x150.png" 
          alt="" 
          className="w-full h-full object-contain"
        />
      </div>

      <div className="container relative">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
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
              Experience the ancient wisdom of Ayurveda delivered to your doorstep
            </p>
          </div>

          {/* Promotion Banner */}
          {isPromotionActive && (
            <Card className="mb-8 border-2 border-gold-dark bg-gradient-to-r from-gold/20 to-gold-dark/20 vintage-frame">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <Gift className="h-8 w-8 text-gold-dark flex-shrink-0" />
                  <div className="flex-1">
                    <h3 className="font-display text-xl font-bold text-brown-dark mb-1">
                      🎉 Limited Time Offer: Buy 2 Get 1 FREE!
                    </h3>
                    <p className="text-brown-dark/80">
                      Only {bogoStatus.remaining.toString()} offers remaining out of {bogoStatus.bogoLimit.toString()}. 
                      Order 2 bottles and get 1 extra bottle absolutely free!
                    </p>
                  </div>
                  <Badge variant="secondary" className="bg-gold-dark text-brown-dark font-bold text-lg px-4 py-2">
                    {bogoStatus.remaining.toString()} Left
                  </Badge>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Product Preview */}
            <div className="space-y-6">
              <Card className="border-2 border-gold-dark/40 bg-cream/80 vintage-frame">
                <CardHeader>
                  <CardTitle className="font-display text-2xl text-brown-dark">Product Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="rounded-xl overflow-hidden shadow-vintage">
                    <img 
                      src="/assets/IMG-20260221-WA0004(1)(1)(1)-1.jpg" 
                      alt="Kesh Amrit authentic product bottle with amber glass, golden cap, complete label showing logo, benefits, and natural ingredients" 
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="font-display text-xl font-semibold text-brown-dark">Kesh Amrit Hair Oil</h3>
                    <p className="text-brown-dark/80 leading-relaxed">
                      Premium Ayurvedic hair oil crafted with 100% Virgin Coconut Oil, Castor Oil, 
                      Vitamin E & Essential Ayurvedic Herbs. Free from mineral oil, parabens, and artificial colors.
                    </p>
                    
                    <div className="space-y-2">
                      <h4 className="font-semibold text-brown-dark">Key Benefits:</h4>
                      <ul className="space-y-1 text-sm text-brown-dark/80">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-dark mt-0.5 flex-shrink-0" />
                          <span>Strengthens roots & nourishes scalp</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-dark mt-0.5 flex-shrink-0" />
                          <span>Prevents early greying of hair</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-dark mt-0.5 flex-shrink-0" />
                          <span>Promotes hair growth</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-dark mt-0.5 flex-shrink-0" />
                          <span>Controls dryness & enhances shine</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Delivery Info */}
              <Card className="border-2 border-gold-dark/40 bg-cream/80 vintage-frame">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Truck className="h-6 w-6 text-gold-dark flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-brown-dark mb-2">Fast Delivery</h4>
                      <p className="text-sm text-brown-dark/80">
                        Your order will be delivered within 1-3 business days across India. 
                        Flat shipping charge of ₹{SHIPPING_COST} applies to all orders.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Form */}
            <div className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Step 1: Select Size & Quantity */}
                <Card className="border-2 border-gold-dark/40 bg-cream/80 vintage-frame">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gold-dark text-brown-dark font-bold">
                        1
                      </div>
                      <CardTitle className="font-display text-xl text-brown-dark">Select Size & Quantity</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="size" className="text-brown-dark">Choose your bottle size</Label>
                      <Select value={selectedSize} onValueChange={(value) => setSelectedSize(value as ProductSize)}>
                        <SelectTrigger id="size" className="border-gold-dark/40">
                          <SelectValue placeholder="Select size" />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.entries(ProductSize).map(([key, value]) => (
                            <SelectItem key={value} value={value}>
                              <div className="flex items-center justify-between w-full gap-4">
                                <span className="flex items-center gap-2">
                                  <Package className="h-4 w-4" />
                                  {sizeLabels[value]}
                                </span>
                                <span className="font-semibold text-gold-dark">
                                  ₹{prices[value]}
                                </span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="quantity" className="text-brown-dark">Quantity</Label>
                      <Select 
                        value={selectedQuantity.toString()} 
                        onValueChange={(value) => setSelectedQuantity(parseInt(value))}
                      >
                        <SelectTrigger id="quantity" className="border-gold-dark/40">
                          <SelectValue placeholder="Select quantity" />
                        </SelectTrigger>
                        <SelectContent>
                          {[1, 2, 3, 4, 5].map((qty) => (
                            <SelectItem key={qty} value={qty.toString()}>
                              {qty} bottle{qty > 1 ? 's' : ''}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {selectedSize && (
                      <div className="p-4 rounded-lg bg-gold/10 border border-gold-dark/30 space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-brown-dark">Price per bottle:</span>
                          <span className="font-semibold text-brown-dark">₹{selectedPrice}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-brown-dark">Quantity:</span>
                          <span className="font-semibold text-brown-dark">×{selectedQuantity}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-brown-dark">Subtotal:</span>
                          <span className="font-semibold text-brown-dark">₹{subtotal}</span>
                        </div>
                        {qualifiesForPromotion && (
                          <div className="flex justify-between items-center text-green-dark pt-2 border-t border-gold-dark/30">
                            <span className="flex items-center gap-2">
                              <Gift className="h-4 w-4" />
                              Buy 2 Get 1 Free:
                            </span>
                            <span className="font-semibold">+1 FREE bottle</span>
                          </div>
                        )}
                        <div className="flex justify-between items-center pt-2 border-t border-gold-dark/30">
                          <span className="text-brown-dark">Shipping:</span>
                          <span className="font-semibold text-brown-dark">₹{SHIPPING_COST}</span>
                        </div>
                        <div className="pt-2 border-t border-gold-dark/30">
                          <div className="flex justify-between items-center font-bold text-lg">
                            <span className="text-brown-dark">Total Amount:</span>
                            <span className="text-gold-dark">₹{totalWithShipping}</span>
                          </div>
                          {qualifiesForPromotion && (
                            <p className="text-xs text-green-dark mt-1 text-right">
                              You'll receive {selectedQuantity + 1} bottles total!
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Step 2: Contact Details */}
                <Card className="border-2 border-gold-dark/40 bg-cream/80 vintage-frame">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gold-dark text-brown-dark font-bold">
                        2
                      </div>
                      <CardTitle className="font-display text-xl text-brown-dark">Contact Details</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-brown-dark">Full Name *</Label>
                      <Input
                        id="name"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Enter your full name"
                        required
                        className="border-gold-dark/40"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="contact" className="text-brown-dark">Contact Number *</Label>
                      <div className="relative">
                        <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brown-dark/60" />
                        <Input
                          id="contact"
                          type="tel"
                          value={contactNumber}
                          onChange={(e) => setContactNumber(e.target.value)}
                          placeholder="Enter your contact number"
                          required
                          className="border-gold-dark/40 pl-10"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address" className="text-brown-dark">Delivery Address *</Label>
                      <Textarea
                        id="address"
                        value={customerAddress}
                        onChange={(e) => setCustomerAddress(e.target.value)}
                        placeholder="Enter your complete delivery address"
                        required
                        rows={4}
                        className="border-gold-dark/40 resize-none"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Step 3: Payment */}
                <Card className="border-2 border-gold-dark/40 bg-cream/80 vintage-frame">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gold-dark text-brown-dark font-bold">
                        3
                      </div>
                      <CardTitle className="font-display text-xl text-brown-dark">Payment via Paytm</CardTitle>
                    </div>
                    <CardDescription className="text-brown-dark/70">
                      Complete your payment using Paytm UPI
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {selectedPrice > 0 ? (
                      <>
                        <div className="p-4 rounded-lg bg-gradient-to-r from-blue-50 to-blue-100 border-2 border-blue-300 space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-blue-900">Amount to Pay:</span>
                            <span className="text-2xl font-bold text-blue-900 flex items-center gap-1">
                              <IndianRupee className="h-5 w-5" />
                              {totalWithShipping}
                            </span>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-blue-200">
                              <div className="flex items-center gap-2">
                                <Smartphone className="h-5 w-5 text-blue-600" />
                                <span className="font-mono font-semibold text-blue-900">Keshamit@ptaxis</span>
                              </div>
                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={handleCopyUPI}
                                className="border-blue-300 hover:bg-blue-50"
                              >
                                {copiedUPI ? (
                                  <>
                                    <Check className="h-4 w-4 mr-1 text-green-600" />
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
                              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-6 text-lg"
                            >
                              <ExternalLink className="mr-2 h-5 w-5" />
                              Pay ₹{totalWithShipping} with Paytm
                            </Button>
                          </div>

                          <p className="text-xs text-blue-800 text-center">
                            Click the button above to open Paytm app and complete payment
                          </p>
                        </div>

                        <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                          <div className="flex items-center h-5">
                            <Checkbox
                              id="payment-confirm"
                              checked={paymentConfirmed}
                              onCheckedChange={(checked) => setPaymentConfirmed(checked as boolean)}
                              className="border-amber-400"
                            />
                          </div>
                          <Label
                            htmlFor="payment-confirm"
                            className="text-sm text-brown-dark cursor-pointer leading-relaxed"
                          >
                            I confirm that I have completed the payment of ₹{totalWithShipping} to the UPI ID{' '}
                            <span className="font-mono font-semibold">Keshamit@ptaxis</span> via Paytm
                          </Label>
                        </div>
                      </>
                    ) : (
                      <p className="text-center text-brown-dark/60 py-4">
                        Please select a size to see payment details
                      </p>
                    )}
                  </CardContent>
                  <CardFooter>
                    <Button
                      type="submit"
                      disabled={isPending || !selectedSize || !paymentConfirmed}
                      className="w-full bg-gold-dark hover:bg-gold text-brown-dark font-bold text-lg py-6 border-2 border-brown-dark/20 shadow-vintage"
                    >
                      {isPending ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Placing Order...
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="mr-2 h-5 w-5" />
                          Confirm Order
                        </>
                      )}
                    </Button>
                  </CardFooter>
                </Card>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
