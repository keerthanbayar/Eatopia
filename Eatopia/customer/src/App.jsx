// customer/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { DishProvider } from "./context/DishContext";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./hooks/useAuth";
import { initAuth } from "./utils/auth";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import TopBar from "./components/TopBar";
import Header from "./components/Header";
import Footer from "./components/Footer";

import Start from "./pages/Start";
import Selection from "./pages/Selection";
import Home from "./pages/Home";
import About from "./pages/About";
import DishDetails from "./pages/DishDetails";
import Cart from "./pages/Cart";
import Payment from "./pages/Payment";

// Initialize auth on app start
initAuth();

// Layout Wrapper
function Layout({ children }) {
  const location = useLocation();
  const path = location.pathname;

  const hideHeaderFooterPaths = ["/start", "/selection", "/cart", "/payment"];
  const hideHeaderFooter = hideHeaderFooterPaths.includes(path) || path.startsWith("/dish/");
  const hideTopBarPaths = ["/start", "/selection", "/home","/about"];
  const showTopBar = !hideTopBarPaths.includes(path);

  return (
    <div className="app-container">
      {showTopBar && <TopBar />}
      {!hideHeaderFooter && <Header />}
      {children}
      {!hideHeaderFooter && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <DishProvider>
          <Router>
            <ToastContainer 
              position="top-center" 
              autoClose={3000} 
              hideProgressBar={false} 
              newestOnTop={false} 
              closeOnClick 
              rtl={false} 
              pauseOnFocusLoss 
              draggable 
              pauseOnHover 
            />

            <Layout>
              <Routes>
                <Route path="/" element={<Navigate replace to="/start" />} />

                {/* Pages without Header/Footer */}
                <Route path="/start" element={<Start />} />
                <Route path="/selection" element={<Selection />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/payment" element={<Payment />} />

                {/* Main Pages */}
                <Route path="/home" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/dish/:id" element={<DishDetails />} />
              </Routes>
            </Layout>
          </Router>
        </DishProvider>
      </CartProvider>
    </AuthProvider>
  );
}