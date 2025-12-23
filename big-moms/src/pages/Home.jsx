import { useState } from "react";
import Navigation from "../components/Navigation";
import Slider from "../components/Slider";
import Footer from "../components/Footer";
import BigMomSignIn from "./BigMomSignIn";
import HomeInfo from "../components/HomeInfo";

const Home = ({ onSignIn, cartCount }) => {
  const [showSignIn, setShowSignIn] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation onSignIn={onSignIn} cartCount={cartCount} />

      <main className="flex-grow">
        <Slider />
        <HomeInfo />
      </main>

      <Footer />

      {showSignIn && <BigMomSignIn onClose={() => setShowSignIn(false)} />}
    </div>
  );
};

export default Home;
