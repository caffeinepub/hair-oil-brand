import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Package, MapPin, Phone, IndianRupee, Truck, Gift, Home } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { useGetOrder } from '../hooks/useOrders';
import { ProductSize } from '../backend';
import { Loader2 } from 'lucide-react';

interface OrderConfirmationProps {
  orderId: bigint;
  customerName: string;
  contactNumber: string;
  customerAddress: string;
}

const SIZE_LABELS = {
  [ProductSize.small]: '100ml',
  [ProductSize.medium]: '350ml',
  [ProductSize.large]: '500ml',
};

export function OrderConfirmation({
  orderId,
  customerName,
  contactNumber,
  customerAddress,
}: OrderConfirmationProps) {
  const { data: order, isLoading } = useGetOrder(orderId);

  if (isLoading || !order) {
    return (
      <section className="py-24 md:py-32 bg-cream relative min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-gold-dark mx-auto mb-4" />
          <p className="text-brown-dark/80">Loading order details...</p>
        </div>
      </section>
    );
  }

  const totalQuantityOrdered = order.orderedProducts.reduce(
    (sum, product) => sum + Number(product.quantity),
    0
  );

  return (
    <section className="py-24 md:py-32 bg-cream relative min-h-screen">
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
        <div className="max-w-3xl mx-auto">
          {/* Success Header */}
          <div className="text-center mb-12 space-y-6">
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-green-light/30 rounded-full blur-xl"></div>
                <CheckCircle2 className="relative h-24 w-24 text-green-dark" />
              </div>
            </div>
            <div className="space-y-3">
              <h1 className="font-display text-4xl md:text-5xl font-bold text-brown-dark">
                Order Confirmed!
              </h1>
              <p className="text-xl text-brown-dark/80">
                Thank you for your order, {customerName}!
              </p>
              <p className="text-lg text-brown-dark/70">
                Your order has been successfully placed and will be delivered soon.
              </p>
            </div>
          </div>

          {/* Order Details Card */}
          <Card className="border-2 border-gold-dark bg-cream-dark/50 shadow-vintage vintage-frame-thick mb-8">
            <CardHeader className="border-b-2 border-gold-dark/30">
              <CardTitle className="font-display text-2xl text-brown-dark flex items-center gap-3">
                <Package className="h-6 w-6 text-gold-dark" />
                Order Details
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              {/* Order ID */}
              <div className="p-4 bg-gold/10 rounded-lg border-2 border-gold-dark/40">
                <p className="text-sm text-brown-dark/70 mb-1">Order ID</p>
                <p className="text-2xl font-bold text-brown-dark">#{orderId.toString()}</p>
              </div>

              {/* Product Details */}
              <div className="space-y-3">
                <h3 className="font-semibold text-brown-dark flex items-center gap-2">
                  <img 
                    src="/assets/generated/lotus-icon.dim_150x150.png" 
                    alt="" 
                    className="h-5 w-5 object-contain"
                  />
                  Product Information
                </h3>
                <div className="grid gap-3">
                  {order.orderedProducts.map((product, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center p-3 bg-cream rounded-lg border border-gold-dark/30"
                    >
                      <div>
                        <span className="font-medium text-brown-dark">
                          Kesh Amrit ayurvedic hair oil {SIZE_LABELS[product.productSize]}
                        </span>
                        <span className="text-brown-dark/60 ml-2">
                          × {Number(product.quantity)}
                        </span>
                      </div>
                      <span className="font-semibold text-gold-dark">
                        ₹{Number(product.quantity) * (
                          product.productSize === ProductSize.small ? 450 :
                          product.productSize === ProductSize.medium ? 800 : 1400
                        )}
                      </span>
                    </div>
                  ))}
                  {order.isPromotion && (
                    <div className="flex items-center gap-2 p-3 bg-green-light/20 rounded-lg border border-green-dark/30">
                      <Gift className="h-5 w-5 text-green-dark" />
                      <span className="font-medium text-green-dark">
                        Buy 2 Get 1 Free Offer Applied - You're getting 1 extra bottle FREE!
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3">
                <h3 className="font-semibold text-brown-dark flex items-center gap-2">
                  <img 
                    src="/assets/generated/lotus-icon.dim_150x150.png" 
                    alt="" 
                    className="h-5 w-5 object-contain"
                  />
                  Payment Summary
                </h3>
                <div className="grid gap-2">
                  <div className="flex justify-between items-center p-3 bg-cream rounded-lg border border-gold-dark/30">
                    <span className="text-brown-dark/80">Product Cost:</span>
                    <div className="flex items-center gap-1 font-medium text-brown-dark">
                      <IndianRupee className="h-4 w-4" />
                      {Number(order.totalPrice)}
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-cream rounded-lg border border-gold-dark/30">
                    <span className="text-brown-dark/80">Shipping Charges:</span>
                    <div className="flex items-center gap-1 font-medium text-brown-dark">
                      <IndianRupee className="h-4 w-4" />
                      {Number(order.shippingCost)}
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gold/20 rounded-lg border-2 border-gold-dark/40">
                    <span className="text-lg font-semibold text-brown-dark">Total Paid:</span>
                    <div className="flex items-center gap-1 text-2xl font-bold text-gold-dark">
                      <IndianRupee className="h-5 w-5" />
                      {Number(order.totalCostIncludingShipping)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Details */}
              <div className="space-y-3">
                <h3 className="font-semibold text-brown-dark flex items-center gap-2">
                  <img 
                    src="/assets/generated/lotus-icon.dim_150x150.png" 
                    alt="" 
                    className="h-5 w-5 object-contain"
                  />
                  Contact Information
                </h3>
                <div className="grid gap-3">
                  <div className="flex items-start gap-3 p-3 bg-cream rounded-lg border border-gold-dark/30">
                    <Phone className="h-5 w-5 text-gold-dark mt-0.5" />
                    <div>
                      <p className="text-sm text-brown-dark/70">Contact Number</p>
                      <p className="font-medium text-brown-dark">{contactNumber}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-cream rounded-lg border border-gold-dark/30">
                    <MapPin className="h-5 w-5 text-gold-dark mt-0.5" />
                    <div>
                      <p className="text-sm text-brown-dark/70">Delivery Address</p>
                      <p className="font-medium text-brown-dark">{customerAddress}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Delivery Information */}
              <div className="p-4 bg-green-light/10 rounded-lg border-2 border-green-dark/30">
                <div className="flex items-start gap-3">
                  <Truck className="h-6 w-6 text-green-dark mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-brown-dark mb-2">Delivery Timeline</h3>
                    <p className="text-brown-dark/80">
                      Your order will be delivered within <span className="font-bold text-green-dark">1-3 business days</span>
                    </p>
                    <p className="text-sm text-brown-dark/70 mt-2">
                      We'll contact you on {contactNumber} for delivery coordination.
                    </p>
                    {order.isPromotion && (
                      <p className="text-sm text-green-dark font-semibold mt-2">
                        Total bottles you'll receive: {totalQuantityOrdered + 1}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Thank You Message */}
          <Card className="border-2 border-gold-dark bg-gradient-to-br from-gold/20 to-gold-dark/20 shadow-vintage vintage-frame mb-8">
            <CardContent className="pt-6 text-center space-y-4">
              <div className="flex justify-center">
                <img 
                  src="/assets/generated/lotus-icon.dim_150x150.png" 
                  alt="" 
                  className="h-16 w-16 object-contain"
                />
              </div>
              <h3 className="font-display text-2xl font-bold text-brown-dark">
                Thank You for Choosing Kesh Amrit!
              </h3>
              <p className="text-brown-dark/80 max-w-xl mx-auto">
                We're excited to be part of your hair care journey. Your order has been confirmed 
                and our team will ensure it reaches you safely. For any queries, feel free to contact us.
              </p>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/">
              <Button 
                size="lg" 
                className="bg-gold-dark hover:bg-gold text-brown-dark border-2 border-brown-dark/20 shadow-vintage"
              >
                <Home className="mr-2 h-5 w-5" />
                Back to Home
              </Button>
            </Link>
            <Link to="/contact">
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-gold-dark text-brown-dark hover:bg-gold/10"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
