import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider, HydrationBoundary, type DehydratedState } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import { Layout } from "@/components/Layout";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import SectionHome from "./pages/SectionHome.tsx";
import ProductsPage from "./pages/ProductsPage.tsx";
import ServicesPage from "./pages/ServicesPage.tsx";
import AboutPage from "./pages/AboutPage.tsx";
import ContactPage from "./pages/ContactPage.tsx";
import ProductDetail from "./pages/ProductDetail.tsx";
import Checkout from "./pages/Checkout.tsx";
import AdminLogin from "./pages/AdminLogin.tsx";
import AdminDashboard from "./pages/AdminDashboard.tsx";
import AdminMessages from "./pages/AdminMessages.tsx";
import ClientsPage from "./pages/ClientsPage.tsx";
import KraEtrPage from "./pages/KraEtrPage.tsx";
import BusinessLaptopsPage from "./pages/BusinessLaptopsPage.tsx";
import PosInventoryPage from "./pages/PosInventoryPage.tsx";
import SchoolManagementPage from "./pages/SchoolManagementPage.tsx";
import { AdminLayout } from "@/components/admin/AdminLayout";
import NotFound from "./pages/NotFound.tsx";
import { SEO_PAGES } from "@/lib/seo/site-config";

const AdminAnalytics = lazy(() => import("./pages/AdminAnalytics.tsx"));

export function createAppQueryClient() {
  return new QueryClient();
}

export const AppRoutes = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route path="/" element={<SectionHome metadata={SEO_PAGES.home} />} />
      <Route
        path="/products"
        element={<ProductsPage metadata={SEO_PAGES.products} />}
      />
      <Route
        path="/services"
        element={<ServicesPage metadata={SEO_PAGES.services} />}
      />
      <Route
        path="/about"
        element={<AboutPage metadata={SEO_PAGES.about} />}
      />
      <Route
        path="/clients"
        element={<ClientsPage metadata={SEO_PAGES.clients} />}
      />
      <Route
        path="/kra-etr-machines-kenya"
        element={<KraEtrPage metadata={SEO_PAGES.kraEtrMachines} />}
      />
      <Route
        path="/business-laptops-nairobi"
        element={<BusinessLaptopsPage metadata={SEO_PAGES.businessLaptops} />}
      />
      <Route
        path="/pos-inventory-software"
        element={<PosInventoryPage metadata={SEO_PAGES.posInventorySoftware} />}
      />
      <Route
        path="/school-management-system"
        element={<SchoolManagementPage metadata={SEO_PAGES.schoolManagementSystem} />}
      />
      <Route
        path="/contact"
        element={<ContactPage metadata={SEO_PAGES.contact} />}
      />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/products/:slug" element={<ProductDetail />} />
      <Route path="/checkout" element={<Checkout />} />
    </Route>

    <Route path="/admin/login" element={<AdminLogin />} />
    <Route element={<ProtectedRoute />}>
      <Route element={<AdminLayout />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/messages" element={<AdminMessages />} />
        <Route
          path="/admin/analytics"
          element={
            <Suspense
              fallback={
                <p className="p-10 text-center text-muted-foreground">
                  Loading analytics...
                </p>
              }
            >
              <AdminAnalytics />
            </Suspense>
          }
        />
      </Route>
    </Route>

    <Route path="*" element={<NotFound />} />
  </Routes>
);

const defaultQueryClient = createAppQueryClient();

interface AppProps {
  dehydratedState?: DehydratedState;
}

const App = ({ dehydratedState }: AppProps) => (
  <HelmetProvider>
    <QueryClientProvider client={defaultQueryClient}>
      <HydrationBoundary state={dehydratedState}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <AuthProvider>
            <CartProvider>
              <BrowserRouter>
                <AppRoutes />
              </BrowserRouter>
            </CartProvider>
          </AuthProvider>
        </TooltipProvider>
      </HydrationBoundary>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
