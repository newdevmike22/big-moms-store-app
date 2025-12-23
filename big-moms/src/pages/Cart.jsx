import { supabase } from "../lib/supabase";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // Added
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { IoMdCloseCircle } from "react-icons/io";

const Cart = ({ onSignIn }) => {
  const navigate = useNavigate(); // Added
  const [user, setUser] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true); // Prevent "Empty Cart" flash

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  useEffect(() => {
    let isMounted = true;

    const getUserAndCart = async () => {
      try {
        const {
          data: { session },
          error: authError,
        } = await supabase.auth.getSession();
        if (authError) throw authError;

        if (session && isMounted) {
          setUser(session.user);

          const { data, error: cartError } = await supabase.from("cart_items").select("*").eq("user_id", session.user.id);

          if (cartError) throw cartError;
          if (isMounted) setCartItems(data || []);
        }
      } catch (error) {
        console.error("Error fetching cart:", error.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    getUserAndCart();
    return () => {
      isMounted = false;
    };
  }, []);

  const updateQuantity = async (itemId, newQty) => {
    if (newQty < 1) return;
    const originalItems = [...cartItems];
    setCartItems((prev) => prev.map((item) => (item.id === itemId ? { ...item, quantity: newQty } : item)));

    const { error } = await supabase.from("cart_items").update({ quantity: newQty }).eq("id", itemId);
    if (error) {
      console.error("Update failed:", error.message);
      setCartItems(originalItems);
    }
  };

  const handleDelete = async (itemId) => {
    const { error } = await supabase.from("cart_items").delete().eq("id", itemId);
    if (error) console.error("Delete failed:", error.message);
    else setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  return (
    <>
      <div className="min-h-screen flex flex-col">
        <Navigation onSignIn={onSignIn} cartCount={cartCount} />
        <div className="mt-10 mb-4">
          <h1 className="text-center text-3xl md:text-4xl lg:text-5xl uppercase font-bold">Your Cart</h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mx-6 sm:mx-10 lg:mx-16 my-6">
          {loading ? (
            <p className="text-center col-span-full">Loading your items...</p>
          ) : !user ? (
            <div className="text-center col-span-full">
              <p className="mb-4">Please sign in to view your cart.</p>
              <button onClick={onSignIn} className="bg-[#bf0404] text-white px-4 py-2 rounded font-bold">
                Sign In
              </button>
            </div>
          ) : cartItems.length === 0 ? (
            <p className="text-center col-span-full">Your cart is empty.</p>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="border rounded shadow p-4 relative flex flex-col items-center bg-white">
                <button onClick={() => handleDelete(item.id)} className="absolute top-2 right-2 text-gray-600 hover:text-red-600">
                  <IoMdCloseCircle className="text-[1.5rem] bg-white" />
                </button>

                <div className="w-full h-auto flex items-center justify-center mb-2">
                  <img src={item.imgSrc} alt={item.title} className="object-contain" />
                </div>

                <h2 className="font-bold text-xl mb-2">{item.title}</h2>

                <div className="flex items-center gap-2 mb-2">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-2 py-1 bg-gray-300 hover:bg-gray-400 rounded">
                    -
                  </button>
                  <span className="font-bold">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2 py-1 bg-gray-300 hover:bg-gray-400 rounded">
                    +
                  </button>
                </div>

                <p className="text-base sm:text-lg lg:text-xl">
                  Price: <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                </p>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="mx-6 sm:mx-10 lg:mx-16 my-6 flex flex-col items-center">
            <h2 className="text-2xl font-bold mb-4">Total: ${cartTotal.toFixed(2)}</h2>
            <button onClick={() => navigate("/Checkout")} className="bg-[#bf0404] text-white text-lg font-bold px-6 py-3 rounded hover:bg-gray-800 transition">
              Checkout
            </button>
          </div>
        )}

        <Footer />
      </div>
    </>
  );
};

export default Cart;
