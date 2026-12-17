import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { ThemeProvider } from './context/ThemeContext';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Dashboard from './pages/admin/Dashboard';
import AdminOrders from './pages/admin/Orders';
import AuditLogPage from './pages/admin/Auditlog';
import PendingTestimonials from './pages/admin/PendingTestimonials';
import ProtectedRoute from './ProtectedRoute';
import ProductDetail from './pages/ProductDetail';
import MtumbaCollection from './pages/MtumbaCollection';
import MtumbaDetail from './pages/MtumbaDetail';
import About from './pages/About';

function App() {
  return (
   <ThemeProvider>
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/admin/orders" element={<ProtectedRoute><AdminOrders /></ProtectedRoute>} />
          <Route path="/admin/audit-log" element={<ProtectedRoute><AuditLogPage /></ProtectedRoute>} />
          <Route path="/admin/testimonials" element={<ProtectedRoute><PendingTestimonials /></ProtectedRoute>} />
          <Route path="/product/:slug" element={<ProductDetail />} />
          <Route path="/mtumba" element={<MtumbaCollection />} />
          <Route path="/mtumba-shoe/:id" element={<MtumbaDetail />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  </ThemeProvider>
  );
}

export default App;