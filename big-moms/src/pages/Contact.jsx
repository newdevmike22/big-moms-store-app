import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { useState } from "react";

const Contact = ({ onSignIn, cartCount }) => {
  const MAX_CHARS = 1000;
  const [comment, setComment] = useState("");

  return (
    <div className="min-h-screen flex flex-col bg-gray-200">
      <Navigation onSignIn={onSignIn} cartCount={cartCount} />
      <div className="mt-12 px-10 text-[1rem] flex-grow text-left mx-auto max-w-[800px] md:max-w-[900px] lg:max-w-[1000px]">
        <h1 className="text-[1.75rem] font-bold uppercase mb-2">Contact Us</h1>
        <p className="text-[12px] mb-2">(* Indicates required fields)</p>

        <form className="space-y-4 mb-4">
          <div className="grid grid-cols-2 gap-4 bg-white py-6 px-4 mb-4">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">Category</label>

              <select defaultValue="" className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-400 focus:outline-none">
                <option value="" disabled>
                  Select
                </option>
                <option value="concern">Concern</option>
                <option value="praise">Praise</option>
                <option value="doubt">Doubt</option>
              </select>
            </div>

            <div></div>
          </div>

          <div className="grid grid-cols-2 gap-4 bg-white py-6 px-4 mb-4">
            <h2 className="col-span-2 text-2xl font-bold mb-4 uppercase">About You</h2>
            <div>
              <label htmlFor="firstName" className="block text-sm font-medium mb-1">
                First Name *
              </label>
              <input type="text" id="firstName" className="w-full rounded-md border px-3 py-2 mb-8" />
              <label htmlFor="email" className="block text-sm font-medium mb-1">
                Email *
              </label>
              <input type="email" id="email" className="w-full rounded-md border px-3 py-2 mb-8" />
              <label htmlFor="phoneNumber" className="block text-sm font-medium mb-1">
                Phone Number *
              </label>
              <input type="tel" id="phoneNumber" className="w-full rounded-md border px-3 py-2" />
            </div>

            <div>
              <label htmlFor="lastName" className="block text-sm font-medium mb-1">
                Last Name *
              </label>
              <input type="text" id="lastName" className="w-full rounded-md border px-3 py-2 mb-[32px]" />
              <label htmlFor="confirmEmail" className="block text-sm font-medium mb-1">
                Confirm Email *
              </label>
              <input type="email" id="confirmEmail" className="w-full rounded-md border px-3 py-2 mb-[33px]" />
              <label className="text-sm font-medium">Preferred Contact Method: *</label>

              <select defaultValue="" className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-400 focus:outline-none mb-8">
                <option value="" disabled>
                  Select
                </option>
                <option value="concern">Concern</option>
                <option value="praise">Praise</option>
                <option value="doubt">Doubt</option>
              </select>
              <label className="text-sm font-medium">Preferred Time of Contact: *</label>

              <select defaultValue="" className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-400 focus:outline-none">
                <option value="" disabled>
                  Select
                </option>
                <option value="concern">Tomorrow</option>
                <option value="praise">Late</option>
                <option value="doubt">Evening</option>
                <option value="doubt">No Preference</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 bg-white py-6 px-4">
            <h2 className="col-span-2 text-2xl font-bold mb-2 uppercase">Comments</h2>

            <p className="col-span-2 text-[12px] text-gray-600">Please do not include any additional personal information (e.g., ID number, credit card information, etc.) in the space below. The Domino's Customer Service Team will contact you if additional information is needed.</p>

            <p className="col-span-2 text-[12px] text-gray-600">
              Maximum {MAX_CHARS} characters, <span className={comment.length > MAX_CHARS - 50 ? "text-red-500" : ""}>{MAX_CHARS - comment.length}</span> characters left.
            </p>

            <div className="col-span-2">
              <textarea value={comment} onChange={(e) => setComment(e.target.value)} maxLength={MAX_CHARS} rows={6} className="w-full rounded-md border px-3 py-2 resize-none" placeholder="Enter your comments here..." />
            </div>
          </div>
          <div className="mt-4 space-y-4">
            {/* Checkbox + text */}
            <label className="flex items-start gap-2 text-[12px]">
              <input type="checkbox" required className="mt-1" />
              <span>I accept the terms and conditions. I have read and agree to the terms and conditions of use and sale.</span>
            </label>

            {/* Buttons */}
            <div className="flex justify-center gap-6">
              <button type="submit" className="bg-red-600 uppercase text-white font-bold px-8 py-2 rounded">
                Send
              </button>
              <button type="button" onClick={() => setComment("")} className="bg-red-600 uppercase text-white font-bold px-8 py-2 rounded">
                Clear
              </button>
            </div>
          </div>
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default Contact;
