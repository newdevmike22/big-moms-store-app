import { supabase } from "../lib/supabase";
import { useState, useEffect } from "react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

const Checkout = ({ onSignIn, cartCount }) => {
  const [user, setUser] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Calculate local count for Navigation
  const displayCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  useEffect(() => {
    const fetchUserAndCart = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session) {
        setUser(session.user);
        const { data, error } = await supabase.from("cart_items").select("*").eq("user_id", session.user.id);

        if (error) console.error(error);
        else setCartItems(data);
      }
    };
    fetchUserAndCart();
  }, []);

  const handleCheckout = async () => {
    if (!user) return alert("Please sign in first");

    try {
      // 1️⃣ Create a new order
      const { data: orderData, error: orderError } = await supabase
        .from("orders")
        .insert([
          {
            user_id: user.id,
            total: cartTotal,
          },
        ])
        .select(); // select to get the inserted order id

      if (orderError) throw orderError;
      const orderId = orderData[0].id;

      // 2️⃣ Insert items into order_items
      const orderItemsPayload = cartItems.map((item) => ({
        order_id: orderId,
        product_id: item.product_id,
        title: item.title,
        imgSrc: item.imgSrc,
        quantity: item.quantity,
        price: item.price,
      }));

      const { error: orderItemsError } = await supabase.from("order_items").insert(orderItemsPayload);
      if (orderItemsError) throw orderItemsError;

      // 3️⃣ Clear the user's cart
      const { error: deleteError } = await supabase.from("cart_items").delete().eq("user_id", user.id);
      if (deleteError) throw deleteError;

      setCartItems([]);
      setOrderPlaced(true);
    } catch (error) {
      console.error("Checkout failed:", error.message);
      alert("Something went wrong. Please try again.");
    }
  };

  if (orderPlaced) {
    return (
      <>
        <div className="min-h-screen flex flex-col">
          <Navigation onSignIn={onSignIn} cartCount={displayCount} />
          <div className="mt-10 text-center flex-grow">
            <h1 className="text-4xl font-bold mb-4">Thank you!</h1>
            <p className="text-xl">Your order has been placed successfully.</p>
          </div>
          <Footer />
        </div>
      </>
    );
  }

  return (
    <>
      <div className="min-h-screen flex flex-col">
        <Navigation onSignIn={onSignIn} cartCount={displayCount} />

        {/* Wrap all middle content in this growing container */}
        <main className="flex-grow">
          <div className="mt-10 mb-4 text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl uppercase font-bold">Checkout</h1>
          </div>

          <div className="mx-6 sm:mx-10 lg:mx-16 my-6">
            {cartItems.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              <>
                <ul>
                  {cartItems.map((item) => (
                    <li key={item.id} className="flex justify-between mb-2">
                      <span>
                        {item.title} x {item.quantity}
                      </span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </li>
                  ))}
                </ul>
                <div className="text-right font-bold text-xl mt-4">Total: ${cartTotal.toFixed(2)}</div>
                <div className="flex justify-center w-full">
                  <button onClick={handleCheckout} className="bg-[#bf0404] text-white text-lg font-bold px-6 py-3 rounded hover:bg-gray-800 transition mt-6">
                    Place Order (Fake)
                  </button>
                </div>
              </>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Checkout;
