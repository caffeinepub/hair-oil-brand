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
import { SiPaytm, SiGooglepay } from 'react-icons/si';
import { useAddOrder } from '../hooks/useOrders';
import { useBOGOStatus } from '../hooks/useBOGOStatus';
import { ProductSize } from '../backend';
import { toast } from 'sonner';
import { OrderConfirmation } from './OrderConfirmation';

interface ProductOption {
  size: ProductSize;
  volume: string;
  price: number;
  label: string;
}

const productOptions: ProductOption[] = [
  { size: ProductSize.small, volume: '100ml', price: 450, label: '100 ML' },
  { size: ProductSize.medium, volume: '350ml', price: 800, label: '350 ML' },
  { size: ProductSize.large, volume: '500ml', price: 1400, label: '500 ML' },
];

const SHIPPING_THRESHOLD = 1000;
const SHIPPING_CHARGE = 50;

export function OrderPage() {
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [paymentInitiated, setPaymentInitiated] = useState(false);
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState<bigint | null>(null);
  const [upiCopied, setUpiCopied] = useState(false);

  const { mutate: addOrder, isPending } = useAddOrder();
  const { data: bogoStatus, isLoading: bogoLoading } = useBOGOStatus();

  const selectedProduct = productOptions.find(p => p.size === selectedSize);
  const isBOGOAvailable = bogoStatus && bogoStatus.remaining > 0n;
  const subtotal = selectedProduct ? selectedProduct.price * quantity : 0;
  const shippingCost = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_CHARGE;
  const totalPrice = subtotal + shippingCost;
  const finalQuantity = isBOGOAvailable ? quantity * 2 : quantity;

  const validatePhoneNumber = (phone: string): boolean => {
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phone);
  };

  const copyUpiId = () => {
    navigator.clipboard.writeText('keshamir@ptaxis');
    setUpiCopied(true);
    toast.success('UPI ID copied to clipboard');
    setTimeout(() => setUpiCopied(false), 2000);
  };

  const generateUpiUrl = (app: 'paytm' | 'gpay') => {
    const upiId = 'keshamir@ptaxis';
    const payeeName = 'Kesh Amrit';
    const amount = totalPrice.toFixed(2);
    const transactionNote = `Order for ${quantity} x ${selectedProduct?.label || 'Kesh Amrit'}`;

    // Standard UPI URL format
    const upiParams = new URLSearchParams({
      pa: upiId,
      pn: payeeName,
      am: amount,
      cu: 'INR',
      tn: transactionNote,
    });

    if (app === 'paytm') {
      // Paytm deep link
      return `paytmmp://pay?${upiParams.toString()}`;
    } else {
      // Google Pay deep link (tez is the scheme for Google Pay)
      return `tez://upi/pay?${upiParams.toString()}`;
    }
  };

  const handlePaymentAppClick = (app: 'paytm' | 'gpay') => {
    if (!selectedSize) {
      toast.error('Please select a bottle size first');
      return;
    }

    if (!customerName.trim() || !customerAddress.trim() || !contactNumber.trim()) {
      toast.error('Please fill in all your details before proceeding to payment');
      return;
    }

    if (!validatePhoneNumber(contactNumber)) {
      toast.error('Please enter a valid 10-digit Indian mobile number');
      return;
    }

    const upiUrl = generateUpiUrl(app);
    const appName = app === 'paytm' ? 'Paytm' : 'Google Pay';

    // Try to open the app
    window.location.href = upiUrl;
    setPaymentInitiated(true);

    toast.success(`Opening ${appName}...`, {
      description: 'Complete the payment and return here to confirm',
    });
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedSize) {
      toast.error('Please select a bottle size');
      return;
    }

    if (!customerName.trim()) {
      toast.error('Please enter your name');
      return;
    }

    if (!customerAddress.trim()) {
      toast.error('Please enter your address');
      return;
    }

    if (!contactNumber.trim()) {
      toast.error('Please enter your contact number');
      return;
    }

    if (!validatePhoneNumber(contactNumber)) {
      toast.error('Please enter a valid 10-digit Indian mobile number');
      return;
    }

    if (!paymentConfirmed) {
      toast.error('Please confirm that you have completed the payment');
      return;
    }

    addOrder(
      {
        customerName: customerName.trim(),
        customerAddress: customerAddress.trim(),
        contactNumber: contactNumber.trim(),
        productSize: selectedSize,
        quantity: BigInt(quantity),
      },
      {
        onSuccess: (orderId) => {
          setPlacedOrderId(orderId);
          setOrderPlaced(true);
        },
        onError: (error) => {
          toast.error('Failed to place order', {
            description: error instanceof Error ? error.message : 'Please try again',
          });
        },
      }
    );
  };

  if (orderPlaced && placedOrderId !== null && selectedProduct) {
    return (
      <OrderConfirmation
        orderId={placedOrderId}
        customerName={customerName}
        contactNumber={contactNumber}
        customerAddress={customerAddress}
        productSize={selectedProduct.label}
        quantity={finalQuantity}
        totalPrice={totalPrice}
        isBOGO={isBOGOAvailable || false}
      />
    );
  }

  return (
    <section className="py-24 md:py-32 bg-cream relative">
      {/* Decorative Elements */}
      <div className="absolute top-12 right-12 w-20 h-20 opacity-15">
        <img 
          src="/assets/generated/lotus-icon.dim_150x150.png" 
          alt="" 
          className="w-full h-full object-contain"
        />
      </div>
      <div className="absolute bottom-12 left-12 w-20 h-20 opacity-15">
        <img 
          src="/assets/generated/lotus-icon.dim_150x150.png" 
          alt="" 
          className="w-full h-full object-contain"
        />
      </div>

      <div className="container relative">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="flex justify-center mb-6">
            <img 
              src="/assets/generated/lotus-icon.dim_150x150.png" 
              alt="" 
              className="h-16 w-16 object-contain"
            />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-brown-dark">
            Order Kesh Amrit
          </h2>
          <p className="text-lg text-brown-dark/80 leading-relaxed">
            Choose your preferred bottle size and place your order today
          </p>
        </div>

        {/* BOGO Promotion Banner */}
        {!bogoLoading && isBOGOAvailable && (
          <div className="max-w-4xl mx-auto mb-12">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-gold/30 via-gold-dark/40 to-gold/30 border-2 border-gold-dark shadow-vintage vintage-frame-thick p-8">
              <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                <Gift className="w-full h-full" />
              </div>
              <div className="relative text-center space-y-3">
                <div className="flex items-center justify-center gap-3">
                  <Gift className="h-8 w-8 text-brown-dark" />
                  <h3 className="font-display text-3xl font-bold text-brown-dark">
                    Special Launch Offer!
                  </h3>
                  <Gift className="h-8 w-8 text-brown-dark" />
                </div>
                <p className="text-xl font-semibold text-brown-dark">
                  Buy One Get One FREE
                </p>
                <p className="text-lg text-brown-dark/90">
                  Limited to first 25 orders only
                </p>
                <Badge variant="secondary" className="text-base px-4 py-2 bg-brown-dark text-cream">
                  {Number(bogoStatus.remaining)} offers remaining
                </Badge>
              </div>
            </div>
          </div>
        )}

        <div className="max-w-6xl mx-auto">
          <form onSubmit={handleConfirmOrder}>
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Product Selection */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gold-dark text-brown-dark font-bold text-lg">
                    1
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-brown-dark">
                    Select Bottle Size
                  </h3>
                </div>
                
                {/* Size Dropdown */}
                <div className="space-y-2">
                  <Label htmlFor="size" className="text-brown-dark text-base">
                    Choose Size
                  </Label>
                  <Select
                    value={selectedSize || ''}
                    onValueChange={(value) => setSelectedSize(value as ProductSize)}
                  >
                    <SelectTrigger className="w-full border-2 border-gold-dark/40 bg-cream focus:border-gold-dark h-12">
                      <SelectValue placeholder="Select bottle size" />
                    </SelectTrigger>
                    <SelectContent>
                      {productOptions.map((option) => (
                        <SelectItem key={option.size} value={option.size}>
                          <div className="flex items-center justify-between w-full gap-4">
                            <span className="font-medium">{option.label}</span>
                            <span className="text-gold-dark font-semibold">₹{option.price}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Product Display */}
                {selectedProduct && (
                  <Card className="border-2 border-gold-dark bg-gold/10 shadow-vintage vintage-frame">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-20 h-20 rounded-lg overflow-hidden bg-cream-dark/30">
                            <img 
                              src="/assets/generated/IMG-20260221-WA0003(2)-1-no-price.dim_800x800.jpg" 
                              alt={`Kesh Amrit ${selectedProduct.volume}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <CardTitle className="font-display text-2xl text-brown-dark">
                              {selectedProduct.label}
                            </CardTitle>
                            <CardDescription className="text-brown-dark/70">
                              Kesh Amrit Hair Oil
                            </CardDescription>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-2xl font-bold text-gold-dark">
                            <IndianRupee className="h-5 w-5" />
                            {selectedProduct.price}
                          </div>
                          <p className="text-xs text-brown-dark/70">per bottle</p>
                        </div>
                      </div>
                    </CardHeader>
                    {isBOGOAvailable && (
                      <CardFooter className="pt-0">
                        <Badge variant="secondary" className="bg-green-light/30 text-green-dark border border-green-dark/30">
                          <Gift className="h-3 w-3 mr-1" />
                          Get 2 bottles for the price of 1!
                        </Badge>
                      </CardFooter>
                    )}
                  </Card>
                )}

                {selectedProduct && (
                  <Card className="border-2 border-gold-dark/40 bg-cream-dark/50 vintage-frame">
                    <CardHeader>
                      <CardTitle className="font-display text-xl text-brown-dark">
                        Quantity
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-4">
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          className="border-2 border-brown-dark/40"
                        >
                          -
                        </Button>
                        <span className="text-2xl font-bold text-brown-dark w-12 text-center">
                          {quantity}
                        </span>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={() => setQuantity(quantity + 1)}
                          className="border-2 border-brown-dark/40"
                        >
                          +
                        </Button>
                      </div>
                      {isBOGOAvailable && (
                        <p className="text-sm text-green-dark mt-3 font-medium">
                          You'll receive {finalQuantity} bottles!
                        </p>
                      )}
                    </CardContent>
                  </Card>
                )}

                {/* Delivery Information */}
                <Card className="border-2 border-gold-dark/40 bg-cream-dark/50 vintage-frame">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <Truck className="h-6 w-6 text-gold-dark" />
                      <CardTitle className="font-display text-xl text-brown-dark">
                        Delivery Information
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <img 
                          src="/assets/generated/lotus-icon.dim_150x150.png" 
                          alt="" 
                          className="h-4 w-4 object-contain"
                        />
                        <span className="text-brown-dark/90">Delivery Time: 1-3 days</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <img 
                          src="/assets/generated/lotus-icon.dim_150x150.png" 
                          alt="" 
                          className="h-4 w-4 object-contain"
                        />
                        <span className="text-brown-dark/90">Free shipping on orders above ₹1000</span>
                      </div>
                      {subtotal > 0 && subtotal < SHIPPING_THRESHOLD && (
                        <div className="mt-3 p-3 bg-gold/20 rounded-lg border border-gold-dark/40">
                          <p className="text-sm text-brown-dark">
                            Add ₹{SHIPPING_THRESHOLD - subtotal} more to get free shipping!
                          </p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Customer Details & Payment */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gold-dark text-brown-dark font-bold text-lg">
                    2
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-brown-dark">
                    Your Details
                  </h3>
                </div>

                <Card className="border-2 border-gold-dark/40 bg-cream-dark/50 vintage-frame">
                  <CardContent className="pt-6 space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-brown-dark">Full Name *</Label>
                      <Input
                        id="name"
                        placeholder="Enter your full name"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        disabled={isPending}
                        className="border-2 border-gold-dark/40 bg-cream focus:border-gold-dark"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="contact" className="text-brown-dark">Contact Number *</Label>
                      <div className="relative">
                        <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brown-dark/60" />
                        <Input
                          id="contact"
                          type="tel"
                          placeholder="10-digit mobile number"
                          value={contactNumber}
                          onChange={(e) => setContactNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                          disabled={isPending}
                          className="border-2 border-gold-dark/40 bg-cream focus:border-gold-dark pl-10"
                          required
                        />
                      </div>
                      <p className="text-xs text-brown-dark/60">Enter 10-digit Indian mobile number</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address" className="text-brown-dark">Delivery Address *</Label>
                      <Textarea
                        id="address"
                        placeholder="Enter your complete delivery address"
                        rows={4}
                        value={customerAddress}
                        onChange={(e) => setCustomerAddress(e.target.value)}
                        disabled={isPending}
                        className="border-2 border-gold-dark/40 bg-cream focus:border-gold-dark resize-none"
                        required
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* UPI Payment Section */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gold-dark text-brown-dark font-bold text-lg">
                    3
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-brown-dark">
                    Payment
                  </h3>
                </div>

                <Card className="border-2 border-gold-dark/40 bg-cream-dark/50 vintage-frame">
                  <CardHeader>
                    <CardTitle className="font-display text-xl text-brown-dark flex items-center gap-2">
                      <IndianRupee className="h-5 w-5" />
                      UPI Payment
                    </CardTitle>
                    <CardDescription className="text-brown-dark/70">
                      Pay securely using your preferred UPI app
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* UPI ID Display */}
                    <div className="space-y-2">
                      <Label className="text-brown-dark text-sm">Pay to UPI ID:</Label>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 px-4 py-3 bg-cream border-2 border-gold-dark/40 rounded-lg font-mono text-brown-dark font-semibold">
                          keshamir@ptaxis
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={copyUpiId}
                          className="border-2 border-gold-dark/40 hover:bg-gold/20"
                        >
                          {upiCopied ? <Check className="h-4 w-4 text-green-dark" /> : <Copy className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>

                    {/* Payment Amount */}
                    {selectedProduct && (
                      <div className="p-4 bg-gold/10 rounded-lg border-2 border-gold-dark/40 space-y-2">
                        <div className="flex justify-between text-brown-dark/80">
                          <span>Subtotal ({quantity} × ₹{selectedProduct.price})</span>
                          <span>₹{subtotal}</span>
                        </div>
                        <div className="flex justify-between text-brown-dark/80">
                          <span>Shipping</span>
                          <span>{shippingCost === 0 ? 'FREE' : `₹${shippingCost}`}</span>
                        </div>
                        <div className="pt-2 border-t-2 border-gold-dark/40 flex justify-between items-center">
                          <span className="font-display text-xl font-bold text-brown-dark">Total Amount</span>
                          <span className="font-display text-2xl font-bold text-gold-dark flex items-center gap-1">
                            <IndianRupee className="h-5 w-5" />
                            {totalPrice}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Payment Instructions */}
                    <div className="space-y-4">
                      <div className="p-4 bg-cream border-2 border-gold-dark/40 rounded-lg space-y-3">
                        <h4 className="font-semibold text-brown-dark flex items-center gap-2">
                          <CheckCircle2 className="h-5 w-5 text-green-dark" />
                          How to Pay:
                        </h4>
                        <ol className="space-y-2 text-sm text-brown-dark/80 list-decimal list-inside">
                          <li>Click on your preferred payment app below</li>
                          <li>Complete the payment in the app</li>
                          <li>Return here and confirm your payment</li>
                          <li>Submit your order</li>
                        </ol>
                      </div>

                      {/* Payment App Buttons */}
                      <div className="space-y-3">
                        <Label className="text-brown-dark text-sm">Choose Payment App:</Label>
                        <div className="grid grid-cols-2 gap-3">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => handlePaymentAppClick('paytm')}
                            disabled={!selectedProduct || isPending}
                            className="h-auto py-4 border-2 border-gold-dark/40 hover:bg-gold/20 hover:border-gold-dark flex flex-col items-center gap-2"
                          >
                            <SiPaytm className="h-8 w-8 text-[#00BAF2]" />
                            <span className="font-semibold">Paytm</span>
                            <ExternalLink className="h-3 w-3 opacity-60" />
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => handlePaymentAppClick('gpay')}
                            disabled={!selectedProduct || isPending}
                            className="h-auto py-4 border-2 border-gold-dark/40 hover:bg-gold/20 hover:border-gold-dark flex flex-col items-center gap-2"
                          >
                            <SiGooglepay className="h-8 w-8 text-[#4285F4]" />
                            <span className="font-semibold">Google Pay</span>
                            <ExternalLink className="h-3 w-3 opacity-60" />
                          </Button>
                        </div>
                      </div>

                      {/* Payment Confirmation Checkbox */}
                      {paymentInitiated && (
                        <div className="p-4 bg-green-light/10 border-2 border-green-dark/30 rounded-lg space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
                          <div className="flex items-start gap-3">
                            <Checkbox
                              id="payment-confirm"
                              checked={paymentConfirmed}
                              onCheckedChange={(checked) => setPaymentConfirmed(checked as boolean)}
                              disabled={isPending}
                              className="mt-1"
                            />
                            <div className="space-y-1">
                              <Label
                                htmlFor="payment-confirm"
                                className="text-brown-dark font-semibold cursor-pointer"
                              >
                                I have completed the payment
                              </Label>
                              <p className="text-xs text-brown-dark/70">
                                Please confirm only after successfully completing the UPI payment
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Order Summary & Submit */}
                {selectedProduct && (
                  <Card className="border-2 border-gold-dark bg-gold/10 shadow-vintage vintage-frame">
                    <CardHeader>
                      <CardTitle className="font-display text-xl text-brown-dark flex items-center gap-2">
                        <Package className="h-5 w-5" />
                        Order Summary
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between text-brown-dark/80">
                          <span>Product:</span>
                          <span className="font-medium text-brown-dark">{selectedProduct.label}</span>
                        </div>
                        <div className="flex justify-between text-brown-dark/80">
                          <span>Quantity:</span>
                          <span className="font-medium text-brown-dark">
                            {quantity} {isBOGOAvailable && `(Get ${finalQuantity}!)`}
                          </span>
                        </div>
                        <div className="flex justify-between text-brown-dark/80">
                          <span>Delivery:</span>
                          <span className="font-medium text-brown-dark">1-3 days</span>
                        </div>
                      </div>
                      <div className="pt-3 border-t-2 border-gold-dark/40">
                        <div className="flex justify-between items-center">
                          <span className="font-display text-lg font-semibold text-brown-dark">Total:</span>
                          <span className="font-display text-2xl font-bold text-gold-dark flex items-center gap-1">
                            <IndianRupee className="h-5 w-5" />
                            {totalPrice}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button
                        type="submit"
                        disabled={!paymentConfirmed || isPending}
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
                            Confirm Order
                          </>
                        )}
                      </Button>
                    </CardFooter>
                  </Card>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
