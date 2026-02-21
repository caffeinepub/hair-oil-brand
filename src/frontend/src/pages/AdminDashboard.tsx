import React from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetAllOrders } from '../hooks/useGetAllOrders';
import { useBOGOStatus } from '../hooks/useBOGOStatus';
import { OrdersTable } from '../components/OrdersTable';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, ShoppingCart, DollarSign, Gift, Package } from 'lucide-react';

export default function AdminDashboard() {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const { data: orders, isLoading: ordersLoading } = useGetAllOrders();
  const { data: bogoStatus } = useBOGOStatus();

  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === 'logging-in';

  // Calculate statistics
  const totalOrders = orders?.length || 0;
  const totalRevenue = orders?.reduce((sum, order) => sum + Number(order.totalCostIncludingShipping), 0) || 0;
  const bogoOrdersCount = orders?.filter(order => order.isPromotion).length || 0;
  const remainingBOGO = bogoStatus?.remaining || 0;

  const handleAuth = async () => {
    if (isAuthenticated) {
      await clear();
    } else {
      try {
        await login();
      } catch (error: any) {
        console.error('Login error:', error);
        if (error.message === 'User is already authenticated') {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  // Not authenticated - show login screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-cream to-cream-dark py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <img 
              src="/assets/generated/lotus-icon.dim_150x150.png" 
              alt="Lotus" 
              className="w-20 h-20 mx-auto mb-4 opacity-80"
            />
            <h1 className="text-4xl font-display font-bold text-brown-dark mb-2">
              Admin Dashboard
            </h1>
            <p className="text-brown-light text-lg">
              Kesh Amrit Order Management
            </p>
          </div>

          <Card className="vintage-frame-thick border-2 border-gold/30 bg-card">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-2xl font-display text-brown-dark">
                Authentication Required
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-muted/50 rounded-lg p-6 border border-gold/20">
                <h3 className="font-semibold text-brown-dark mb-3 flex items-center gap-2">
                  <span className="text-gold">🔐</span>
                  Login Instructions
                </h3>
                <ol className="space-y-2 text-sm text-brown list-decimal list-inside">
                  <li>Click the "Login with Internet Identity" button below</li>
                  <li>You will be redirected to Internet Identity authentication</li>
                  <li>Complete the authentication process</li>
                  <li>You will be redirected back to the admin dashboard</li>
                </ol>
              </div>

              <div className="text-center">
                <Button
                  onClick={handleAuth}
                  disabled={isLoggingIn}
                  size="lg"
                  className="bg-gold hover:bg-gold-dark text-brown-dark font-semibold px-8 py-6 text-lg shadow-glow-gold"
                >
                  {isLoggingIn ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Logging in...
                    </>
                  ) : (
                    'Login with Internet Identity'
                  )}
                </Button>
              </div>

              <div className="text-center text-xs text-muted-foreground pt-4 border-t border-gold/20">
                <p>Secure authentication powered by Internet Identity</p>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8 flex justify-center">
            <img 
              src="/assets/generated/corner-ornament.dim_200x200.png" 
              alt="Ornament" 
              className="w-24 h-24 opacity-40"
            />
          </div>
        </div>
      </div>
    );
  }

  // Authenticated - show dashboard
  return (
    <div className="min-h-screen bg-gradient-to-b from-cream to-cream-dark py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <img 
              src="/assets/generated/lotus-icon.dim_150x150.png" 
              alt="Lotus" 
              className="w-16 h-16 opacity-80"
            />
            <div>
              <h1 className="text-4xl font-display font-bold text-brown-dark">
                Admin Dashboard
              </h1>
              <p className="text-brown-light">
                Kesh Amrit Order Management
              </p>
            </div>
          </div>
          <Button
            onClick={handleAuth}
            variant="outline"
            className="border-gold/30 hover:bg-gold/10"
          >
            Logout
          </Button>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="vintage-frame border-2 border-gold/30 bg-gradient-to-br from-card to-cream">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-brown-light">
                Total Orders
              </CardTitle>
              <ShoppingCart className="h-5 w-5 text-gold-dark" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-brown-dark font-display">
                {totalOrders}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                All time orders
              </p>
            </CardContent>
          </Card>

          <Card className="vintage-frame border-2 border-gold/30 bg-gradient-to-br from-card to-cream">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-brown-light">
                Total Revenue
              </CardTitle>
              <DollarSign className="h-5 w-5 text-gold-dark" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-brown-dark font-display">
                ₹{totalRevenue.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Including shipping
              </p>
            </CardContent>
          </Card>

          <Card className="vintage-frame border-2 border-gold/30 bg-gradient-to-br from-card to-cream">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-brown-light">
                BOGO Orders
              </CardTitle>
              <Gift className="h-5 w-5 text-gold-dark" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-brown-dark font-display">
                {bogoOrdersCount}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Promotion applied
              </p>
            </CardContent>
          </Card>

          <Card className="vintage-frame border-2 border-gold/30 bg-gradient-to-br from-card to-cream">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-brown-light">
                BOGO Remaining
              </CardTitle>
              <Package className="h-5 w-5 text-gold-dark" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-brown-dark font-display">
                {remainingBOGO}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Out of 25 slots
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Orders Table */}
        <Card className="vintage-frame-thick border-2 border-gold/30 bg-card">
          <CardHeader>
            <CardTitle className="text-2xl font-display text-brown-dark">
              All Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            {ordersLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-gold-dark" />
                <span className="ml-3 text-brown-light">Loading orders...</span>
              </div>
            ) : (
              <OrdersTable orders={orders || []} />
            )}
          </CardContent>
        </Card>

        {/* Decorative footer */}
        <div className="mt-8 flex justify-center">
          <img 
            src="/assets/generated/corner-ornament.dim_200x200.png" 
            alt="Ornament" 
            className="w-24 h-24 opacity-40"
          />
        </div>
      </div>
    </div>
  );
}
