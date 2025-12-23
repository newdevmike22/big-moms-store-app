import { useState } from "react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { FaCookie, FaCheckCircle } from "react-icons/fa"; // Added FaCheckCircle
import { supabase } from "../lib/supabase";

const ProfileForm = ({ onSignIn, cartCount }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    confirmEmail: "",
    phone: "",
    ext: "",
    password: "",
    confirmPassword: "",
    marketing: true,
  });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false); // New Success State
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";

    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.confirmEmail) newErrors.confirmEmail = "Please confirm your email";
    if (formData.email !== formData.confirmEmail) {
      newErrors.confirmEmail = "Emails do not match";
    }

    if (!formData.password) newErrors.password = "Password is required";
    if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (!formData.confirmPassword) newErrors.confirmPassword = "Please confirm your password";
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    if (!validate()) return;

    setLoading(true);

    // 1️⃣ Create auth user
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: formData.email,
      password: formData.password,
    });

    if (authError) {
      setSubmitError(authError.message);
      setLoading(false);
      return;
    }

    const user = authData.user;

    // 2️⃣ Insert profile row
    const { error: profileError } = await supabase.from("profiles").insert({
      id: user.id,
      first_name: formData.firstName,
      last_name: formData.lastName,
      phone: formData.phone,
      ext: formData.ext,
      marketing: formData.marketing,
    });

    setLoading(false);

    if (profileError) {
      setSubmitError(profileError.message);
      return;
    }

    // Success!
    console.log("Profile created successfully");
    setIsSuccess(true); // Trigger the success view
  };

  const Label = ({ text }) => (
    <label className="w-48 text-sm font-medium text-gray-700">
      <span className="text-red-500">*</span> {text}:
    </label>
  );

  const Input = (props) => <input {...props} className="w-full border border-gray-300 rounded-sm px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-red-500" />;

  return (
    <>
      <Navigation onSignIn={onSignIn} cartCount={cartCount} />

      <div className="min-h-screen">
        <div className="mt-12">
          <FaCookie className="mx-auto text-center text-5xl" />
          <h1 className="mx-2 text-center text-[1.4rem] font-bold uppercase md:text-3xl lg:text-4xl pt-2 pb-4">Create A Big Mom's Profile</h1>
        </div>

        {isSuccess ? (
          // Success Message View
          <div className="max-w-2xl mx-auto bg-white p-12 text-center shadow-sm border border-gray-100 mt-8 rounded-md">
            <FaCheckCircle className="text-green-500 text-6xl mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Profile Created!</h2>
            <p className="text-gray-600 mb-6">
              We've sent a confirmation link to <span className="font-bold text-gray-900">{formData.email}</span>. Please check your email and click the link to activate your account.
            </p>
            <button onClick={() => window.location.reload()} className="text-red-600 font-semibold hover:underline">
              Back to Sign Up
            </button>
          </div>
        ) : (
          // The Original Form
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto bg-white p-6 space-y-4">
            {submitError && <p className="text-sm text-red-600 bg-red-50 p-2 rounded">{submitError}</p>}

            <div className="flex items-center gap-4">
              <Label text="First Name" />
              <div className="w-full">
                <Input name="firstName" value={formData.firstName} onChange={handleChange} />
                {errors.firstName && <p className="text-xs text-red-600 mt-1">{errors.firstName}</p>}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Label text="Last Name" />
              <div className="w-full">
                <Input name="lastName" value={formData.lastName} onChange={handleChange} />
                {errors.lastName && <p className="text-xs text-red-600 mt-1">{errors.lastName}</p>}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Label text="Email" />
              <div className="w-full">
                <Input type="email" name="email" value={formData.email} onChange={handleChange} />
                {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Label text="Confirm Email" />
              <div className="w-full">
                <Input type="email" name="confirmEmail" value={formData.confirmEmail} onChange={handleChange} />
                {errors.confirmEmail && <p className="text-xs text-red-600 mt-1">{errors.confirmEmail}</p>}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Label text="Phone Number" />
              <div className="flex gap-2 w-full">
                <Input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} />
                <Input name="ext" placeholder="Ext." className="w-24" value={formData.ext} onChange={handleChange} />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Label text="Password" />
              <div className="w-full">
                <Input type="password" name="password" value={formData.password} onChange={handleChange} />
                <p className="text-xs text-gray-500 mt-1">Needs Up! Use at least 8 characters</p>
                {errors.password && <p className="text-xs text-red-600 mt-1">{errors.password}</p>}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Label text="Confirm Password" />
              <div className="w-full">
                <Input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} />
                {errors.confirmPassword && <p className="text-xs text-red-600 mt-1">{errors.confirmPassword}</p>}
              </div>
            </div>

            <div className="flex items-start gap-2 pl-48">
              <input type="checkbox" name="marketing" checked={formData.marketing} onChange={handleChange} className="mt-1 accent-red-600" />
              <p className="text-sm text-gray-700">Yes, I would like to receive e-mail offers from Big Mom's.</p>
            </div>

            <div className="pl-48 pt-4">
              <button type="submit" disabled={loading} className="bg-red-600 text-white px-8 py-2 rounded-sm text-sm font-semibold hover:bg-red-700 transition disabled:opacity-50">
                {loading ? "CREATING..." : "CREATE YOUR PROFILE"}
              </button>
            </div>
          </form>
        )}

        {!isSuccess && (
          <p className="text-center mt-4">
            <span className="text-red-500">*</span> Indicates required field
          </p>
        )}
      </div>

      <Footer />
    </>
  );
};

export default ProfileForm;
