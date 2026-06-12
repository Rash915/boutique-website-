import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CollectionPage } from './pages/CollectionPage';
import { CartPage } from './pages/CartPage';
import { WishlistPage } from './pages/WishlistPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderSuccessPage } from './pages/OrderSuccessPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { AccountPage } from './pages/AccountPage';
import { OrderTrackingPage } from './pages/OrderTrackingPage';
import { CustomDesignPage } from './pages/CustomDesignPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { MainLayout } from './layout/MainLayout';

export default function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          {/* Main Pages */}
          <Route path="/" element={<HomePage />} />
        
        {/* Product Routes */}
        <Route path="/product/:id" element={<ProductDetailPage />} />
        
        {/* Collection Routes */}
        <Route path="/sarees" element={<CollectionPage category="sarees" />} />
        <Route path="/lehengas" element={<CollectionPage category="lehengas" />} />
        <Route path="/kurtis" element={<CollectionPage category="kurtis" />} />
        <Route path="/aari-blouses" element={<CollectionPage category="aari-blouses" />} />
        <Route path="/kids-collection" element={<CollectionPage category="kids-collection" />} />
        <Route path="/bridal-collection" element={<CollectionPage category="bridal-collection" />} />
        <Route path="/festive-collection" element={<CollectionPage category="festive-collection" />} />
        <Route path="/new-arrivals" element={<CollectionPage category="new-arrivals" />} />
        
        {/* Shopping Routes */}
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-success" element={<OrderSuccessPage />} />
        <Route path="/order-tracking/:orderId" element={<OrderTrackingPage />} />
        
        {/* Auth Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        
        {/* User Account Routes */}
        <Route path="/account" element={<AccountPage />} />
        <Route path="/account/orders" element={<AccountPage section="orders" />} />
        <Route path="/account/wishlist" element={<AccountPage section="wishlist" />} />
        
        {/* Custom Design Route */}
        <Route path="/custom-design" element={<CustomDesignPage />} />
        
        {/* About & Contact Routes */}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        
        {/* Admin Routes */}
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
      </MainLayout>
    </Router>
  );
}
