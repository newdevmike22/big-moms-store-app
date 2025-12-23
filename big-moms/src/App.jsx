import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from "./lib/supabase";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import BigMomSignIn from "./pages/BigMomSignIn";
import ProfileForm from "./pages/ProfileForm";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import About from "./pages/About";
import Legal from "./pages/Legal";
import Contact from "./pages/Contact";

const App = () => {
  const [showSignIn, setShowSignIn] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  // Calculate global cart count
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const fetchCart = async () => {
    try {
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) throw sessionError;

      // If no session, we just clear the cart and stop
      if (!session) {
        setCartItems([]);
        return;
      }

      const { data, error: cartError } = await supabase.from("cart_items").select("*").eq("user_id", session.user.id);

      if (cartError) throw cartError;

      setCartItems(data || []);
    } catch (err) {
      console.error("Error in fetchCart:", err.message);
    }
  };

  useEffect(() => {
    fetchCart();

    // Optional: Listen for auth changes to re-fetch cart on login
    const { data: authListener } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_IN") fetchCart();
      if (event === "SIGNED_OUT") setCartItems([]);
    });

    return () => authListener.subscription.unsubscribe();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* Pass cartCount to every page so their Navbars can see it */}
        <Route path="/" element={<Home onSignIn={() => setShowSignIn(true)} cartCount={cartCount} />} />
        <Route path="/Menu" element={<Menu onSignIn={() => setShowSignIn(true)} cartCount={cartCount} />} />
        <Route path="/ProfileForm" element={<ProfileForm onSignIn={() => setShowSignIn(true)} cartCount={cartCount} />} />

        {/* The Cart page needs the full list and the fetch function to update things */}
        <Route path="/Cart" element={<Cart onSignIn={() => setShowSignIn(true)} cartItems={cartItems} setCartItems={setCartItems} fetchCart={fetchCart} />} />
        <Route path="/Checkout" element={<Checkout onSignIn={() => setShowSignIn(true)} cartCount={cartCount} />} />
        <Route path="/About" element={<About onSignIn={() => setShowSignIn(true)} cartCount={cartCount} />} />
        <Route path="/Legal" element={<Legal onSignIn={() => setShowSignIn(true)} cartCount={cartCount} />} />
        <Route path="/Contact" element={<Contact onSignIn={() => setShowSignIn(true)} cartCount={cartCount} />} />
      </Routes>

      {showSignIn && <BigMomSignIn onClose={() => setShowSignIn(false)} />}
    </BrowserRouter>
  );
};

export default App;
