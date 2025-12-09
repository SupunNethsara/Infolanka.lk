import React from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import AboutUs from '@/pages/AboutUs';
import Destinations from '@/pages/Destinations';
import DestinationDetail from '@/pages/DestinationDetail';
import Services from '@/pages/Services';
import ServiceDetail from '@/pages/ServiceDetail';
import Blog from '@/pages/Blog';
import BlogDetail from '@/pages/BlogDetail';
import BlogCategoryDetail from '@/pages/BlogCategoryDetail';
import ContactUs from '@/pages/ContactUs';
import AdminPanel from '@/pages/AdminPanel';
import SearchResults from '@/pages/SearchResults';
import LoginPage from '@/pages/LoginPage';
import { Toaster } from '@/components/ui/toaster';
import AdminLayout from './components/AdminLayout';
import ScrollToTop from './components/ScrollToTop';
import ScrollToTopButton from './components/ScrollToTopButton';

const AppContent = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const isLoginRoute = location.pathname === '/login';
  const showHeaderFooter = !isAdminRoute && !isLoginRoute;

  console.log("Current Path:", location.pathname);

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950">
      <ScrollToTop />
      {showHeaderFooter && <Header />}
      <main className="flex-grow">
        <Routes>
          <Route path="/en_US/*" element={<Services />} />
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/destinations/:id" element={<DestinationDetail />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:id" element={<ServiceDetail />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
          <Route path="/blog/category/:id" element={<BlogCategoryDetail />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin" element={
              <AdminLayout>
                <AdminPanel />
              </AdminLayout>
          } />
          <Route path="/search" element={<SearchResults />} />
        </Routes>
      </main>
      <Toaster />
      {showHeaderFooter && <Footer />}
      {showHeaderFooter && <ScrollToTopButton />}
    </div>
  );
}


function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;