import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Breadcrumbs from './components/Breadcrumbs';
import CartDrawer from './components/CartDrawer';
import HamburgerMenu from './components/HamburgerMenu';
import Footer from './components/Footer';
import { supabase } from './lib/supabase';
import { ThemeProvider } from './context/ThemeContext';

// Pages
import SplashScreen from './pages/SplashScreen';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import OTPVerification from './pages/OTPVerification';
import Checkout from './pages/Checkout';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Wishlist from './pages/Wishlist';
import OrderTracking from './pages/OrderTracking';
import AdminLogin from './pages/AdminLogin';
import Profile from './pages/Profile';
import MyOrders from './pages/MyOrders';
import Coupons from './pages/Coupons';
import SavedAddresses from './pages/SavedAddresses';
import GiftCards from './pages/GiftCards';
import Notifications from './pages/Notifications';

function AppContent() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('smartstock_cart');
    if (savedCart) {
      try {
        return JSON.parse(savedCart);
      } catch (e) {
        console.error("Failed to parse cart", e);
      }
    }
    return [];
  });
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('smartstock_wishlist');
    return saved ? JSON.parse(saved) : [];
  });
  const [recentProducts, setRecentProducts] = useState(() => {
    const saved = localStorage.getItem('smartstock_recent');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null);

  const location = useLocation();

  const fetchData = async () => {
    try {
      setLoading(true);
      // Fetch products with their category details and all categories
      const [productsRes, categoriesRes] = await Promise.all([
        supabase.from('products').select('*, categories(name)'),
        supabase.from('categories').select('*')
      ]);

      if (productsRes.error) throw productsRes.error;
      if (categoriesRes.error) throw categoriesRes.error;

      // Map products to include 'category' name string for backward compatibility
      const mappedProducts = productsRes.data.map(p => {
        let categoryName = '';
        if (p.categories) {
          categoryName = Array.isArray(p.categories) 
            ? p.categories[0]?.name 
            : p.categories.name;
        }
        return {
          ...p,
          category: categoryName || 'Uncategorized'
        };
      });

      setProducts(mappedProducts);
      setCategories(categoriesRes.data);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Cart loaded via lazy initialization during state creation

  useEffect(() => {
    localStorage.setItem('smartstock_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('smartstock_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('smartstock_recent', JSON.stringify(recentProducts));
  }, [recentProducts]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('smartstock_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('smartstock_user');
    }
  }, [user]);

  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) return prev.filter(item => item.id !== product.id);
      return [...prev, product];
    });
  };

  const addToRecent = (product) => {
    setRecentProducts(prev => {
      const filtered = prev.filter(item => item.id !== product.id);
      return [product, ...filtered].slice(0, 10);
    });
  };

  const handleAddToCart = (product) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.product.id === product.id);
      if (existingItem) {
        if (existingItem.quantity >= product.stock) return prev;
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (productId) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.product.id === productId);
      if (existingItem.quantity === 1) {
        return prev.filter(item => item.product.id !== productId);
      }
      return prev.map(item =>
        item.product.id === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );
    });
  };

  const cartTotal = cartItems.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  const cartItemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {!isAdminRoute && (
        <Header
          cartItemCount={cartItemCount}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenMenu={() => setIsMenuOpen(true)}
          user={user}
          setUser={setUser}
        />
      )}

      <Breadcrumbs />

      <main className="flex-1 w-full relative flex flex-col">
        <Routes>
          <Route path="/" element={<SplashScreen />} />
          <Route path="/home" element={
            loading ? (
              <div className="flex-1 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
              </div>
            ) : error ? (
              <div className="flex-1 flex items-center justify-center text-red-600">
                Error: {error}
              </div>
            ) : (
              <Home
                products={products}
                categories={categories}
                cartItems={cartItems}
                onAddToCart={handleAddToCart}
                onRemoveFromCart={handleRemoveFromCart}
                wishlist={wishlist}
                toggleWishlist={toggleWishlist}
                recentProducts={recentProducts}
                addToRecent={addToRecent}
              />
            )
          } />
          <Route path="/login" element={user ? <Navigate to="/home" /> : <Login />} />
          <Route path="/signup" element={user ? <Navigate to="/home" /> : <Signup />} />
          <Route path="/otp" element={user ? <Navigate to="/home" /> : <OTPVerification setUser={setUser} />} />
          <Route path="/checkout" element={
            <Checkout
              cartItems={cartItems}
              cartTotal={cartTotal}
              setCartItems={setCartItems}
              user={user}
            />
          } />
          <Route path="/wishlist" element={
            <Wishlist
              wishlist={wishlist}
              cartItems={cartItems}
              onAddToCart={handleAddToCart}
              onRemoveFromCart={handleRemoveFromCart}
              toggleWishlist={toggleWishlist}
            />
          } />
          <Route path="/track/:orderId" element={<OrderTracking />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
          <Route path="/dashboard" element={<UserDashboard />} />
          <Route path="/profile" element={user ? <Profile user={user} setUser={setUser} /> : <Navigate to="/login" />} />
          <Route path="/orders" element={user ? <MyOrders user={user} /> : <Navigate to="/login" />} />
          <Route path="/coupons" element={<Coupons />} />
          <Route path="/addresses" element={user ? <SavedAddresses user={user} /> : <Navigate to="/login" />} />
          <Route path="/gift-cards" element={user ? <GiftCards user={user} /> : <Navigate to="/login" />} />
          <Route path="/notifications" element={user ? <Notifications user={user} /> : <Navigate to="/login" />} />
        </Routes>
      </main>

      {!isAdminRoute && <Footer />}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onAddToCart={handleAddToCart}
        onRemoveFromCart={handleRemoveFromCart}
        cartTotal={cartTotal}
      />

      <HamburgerMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        user={user}
        setUser={setUser}
      />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <Router>
        <AppContent />
      </Router>
    </ThemeProvider>
  );
}

export default App;
