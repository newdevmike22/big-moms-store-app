import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

const Legal = ({ onSignIn, cartCount }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation onSignIn={onSignIn} cartCount={cartCount} />
      <div className="mt-12 px-10 text-[1rem] flex-grow text-left mx-auto max-w-[800px] md:max-w-[900px] lg:max-w-[1000px]">
        <h1 className="text-[1.75rem] font-bold">Terms of use</h1>

        <ol className="list-decimal pl-8 marker:font-bold">
          <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente, non dolor. Sequi quos deleniti unde!</li>
          <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat consectetur voluptate veritatis ratione?</li>
          <li>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Exercitationem ipsum sunt totam molestiae velit quos?</li>
          <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere, impedit dignissimos.</li>
          <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae iste id explicabo, cumque obcaecati delectus officia!</li>
          <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci accusantium numquam aut.</li>
          <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis nesciunt excepturi officia facere eius.</li>
          <li>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Libero quos non labore. Consectetur!</li>
          <li>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Placeat aliquid laborum recusandae maxime corporis perspiciatis.</li>
        </ol>
      </div>
      <Footer />
    </div>
  );
};

export default Legal;
