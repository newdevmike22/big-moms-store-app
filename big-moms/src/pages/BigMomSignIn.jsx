import { FaLock, FaFacebookF, FaGoogle } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { useEffect, useState } from "react";

export default function BigMomSignIn({ onClose }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState(null);

  const handleGoogleSignIn = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin, // Changes automatically based on where you are
      },
    });
  };

  const handleFacebookSignIn = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "facebook",
      options: {
        redirectTo: window.location.origin, // This makes it work on both Localhost and Netlify
      },
    });
  };

  const handleEmailSignIn = async (e) => {
    e.preventDefault();
    setAuthError(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setAuthError(error.message);
    } else {
      onClose();
    }
  };

  const handlePasswordReset = async () => {
    if (!email) {
      setAuthError("Please enter your email first.");
      return;
    }

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: "http://localhost:5173/ProfileForm",
    });

    if (error) {
      setAuthError(error.message);
    } else {
      setAuthError("Password reset email sent. Check your inbox.");
    }
  };

  useEffect(() => {
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" && session) {
        onClose();
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 bg-black/50 overflow-y-auto">
      <div className="min-h-screen flex justify-center px-4 py-10">
        <div className="relative w-full max-w-md bg-white rounded-md shadow-xl p-6 my-auto">
          {/* Close */}
          <button type="button" onClick={onClose} className="absolute top-3 right-3 text-gray-500 hover:text-black">
            <IoClose size={22} />
          </button>

          {/* Header */}
          <h2 className="text-2xl font-extrabold tracking-wide text-gray-900">SIGN IN TO YOUR BIG MOM'S PROFILE</h2>

          <p className="mt-1 text-sm">
            Don't have one?{" "}
            <Link to="/ProfileForm" className="text-blue-600 font-semibold hover:underline">
              CREATE ONE ▸
            </Link>
          </p>

          {/* Form */}
          <form className="mt-5 space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700">Password</label>
              <div className="relative">
                <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full border border-gray-300 rounded px-3 py-2 pr-12 focus:outline-none focus:ring-2 focus:ring-blue-600" />
                <button type="button" className="absolute inset-y-0 right-3 text-xs font-bold text-gray-600" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? "HIDE" : "SHOW"}
                </button>
              </div>
            </div>

            <button type="button" onClick={handlePasswordReset} className="text-sm text-blue-600 font-semibold hover:underline">
              FORGOT PASSWORD?
            </button>

            {authError && <p className="text-sm font-semibold text-red-600">{authError}</p>}

            <button type="submit" onClick={handleEmailSignIn} className="w-full flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 rounded">
              <FaLock /> SIGN IN FOR THIS ORDER
            </button>

            <button type="submit" onClick={handleEmailSignIn} className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded">
              <FaLock /> SIGN IN & KEEP ME SIGNED IN
            </button>

            <p className="text-xs text-gray-500 text-center">Securely access your recent orders, saved locations, and payment methods.</p>

            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-gray-300" />
              <span className="text-xs font-bold text-gray-500">OR</span>
              <div className="flex-1 h-px bg-gray-300" />
            </div>

            <button type="button" onClick={handleFacebookSignIn} className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded">
              <FaFacebookF /> SIGN IN
            </button>

            <button type="button" onClick={handleGoogleSignIn} className="w-full flex items-center justify-center gap-3 border border-gray-300 hover:bg-gray-100 font-bold py-3 rounded">
              <FaGoogle className="text-red-500" /> SIGN IN WITH GOOGLE
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
