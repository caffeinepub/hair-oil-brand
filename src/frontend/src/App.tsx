import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import { Layout } from './components/Layout';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { DirectionsSection } from './components/DirectionsSection';
import { ProductsSection } from './components/ProductsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Toaster } from '@/components/ui/sonner';
import OrderPageRoute from './pages/OrderPage';
import ContactPageRoute from './pages/ContactPage';
import AdminDashboard from './pages/AdminDashboard';

const queryClient = new QueryClient();

// Root route with Layout
const rootRoute = createRootRoute({
  component: Layout,
});

// Home route
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: function Home() {
    return (
      <>
        <HeroSection />
        <AboutSection />
        <DirectionsSection />
        <ProductsSection />
        <TestimonialsSection />
      </>
    );
  },
});

// Order route
const orderRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/order',
  component: OrderPageRoute,
});

// Contact route
const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/contact',
  component: ContactPageRoute,
});

// Admin route
const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: AdminDashboard,
});

// Create router
const routeTree = rootRoute.addChildren([indexRoute, orderRoute, contactRoute, adminRoute]);
const router = createRouter({ routeTree });

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
