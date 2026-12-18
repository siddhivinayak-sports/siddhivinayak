import { Route, Routes } from 'react-router-dom';
import Layout from '@/components/Layout';
import HomePage from '@/pages/HomePage';
import ProductsPage from '@/pages/ProductsPage';
import CheckoutPage from '@/pages/CheckoutPage';
import OrderSuccessPage from '@/pages/OrderSuccessPage';
import AboutUsPage from '@/pages/AboutUsPage';
import ContactPage from '@/pages/ContactPage';
import NotFoundPage from '@/pages/NotFoundPage';
import { CartProvider } from '@/context/CartContext';
import { CatalogProvider } from '@/context/CatalogContext';

export default function App() {
  return (
    <CartProvider>
      <CatalogProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products/" element={<ProductsPage />} />
            <Route path="/checkout/" element={<CheckoutPage />} />
            <Route path="/order-success/" element={<OrderSuccessPage />} />
            <Route path="/about-us/" element={<AboutUsPage />} />
            <Route path="/contact-us/" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </CatalogProvider>
    </CartProvider>
  );
}
