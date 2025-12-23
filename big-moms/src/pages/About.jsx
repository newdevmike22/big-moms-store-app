import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

const About = ({ onSignIn, cartCount }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation onSignIn={onSignIn} cartCount={cartCount} />
      <div className="mt-12 px-10 text-[1rem] flex-grow text-left mx-auto max-w-[800px] md:max-w-[900px] lg:max-w-[1000px]">
        <h1 className="text-[1.75rem] font-bold">Cookies</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad laborum deleniti quibusdam! Consequatur totam laboriosam provident debitis repudiandae saepe voluptatibus quibusdam optio nobis a, nostrum id aperiam nam, necessitatibus iusto, tenetur velit maiores fugiat officiis in ullam voluptates voluptatum laudantium.</p>
        <h2 className="text-[1.25rem] font-bold my-4">Big Mom's Cookies USA</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam maiores dolorum optio enim. Nesciunt porro omnis cumque eos quos amet fuga atque, veritatis, minima nobis eius, voluptas dolores rem suscipit debitis. Impedit hic obcaecati, aliquid optio in placeat dolor nam, et tempora molestiae consectetur eos corporis, assumenda aut quasi enim consequatur? Culpa minima accusantium saepe fuga, commodi nam harum consequatur.</p>
        <h2 className="text-[1.25rem] font-bold my-4">The Story of Big Mom's Cookies</h2>
        <p className="mb-4">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cupiditate et mollitia enim eaque perspiciatis culpa cumque tempore doloremque quam neque? Eum totam quae nemo odit incidunt sequi explicabo tempore cumque atque officiis laudantium, eveniet dolorum? Doloremque iste rem reiciendis, ipsam facilis at accusantium, adipisci earum aliquam nam nemo molestiae.</p>
        <ul className="list-disc pl-6">
          <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Non repudiandae iure suscipit!</li>
          <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. In animi aliquid hic sequi corporis odit obcaecati!</li>
          <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas!</li>
        </ul>
        <h2 className="text-[1.25rem] font-bold my-4">Beyond Baking Cookies</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo labore voluptas sunt laborum, asperiores, ullam mollitia commodi reiciendis suscipit, maxime accusantium dolorum reprehenderit blanditiis iusto odit porro voluptatibus aspernatur atque? Voluptates ipsa ad dignissimos eos quo explicabo eius quibusdam nam illum quas. Ratione, blanditiis fugit sequi tempora ad dicta repellat incidunt voluptatum sit dolore quis nihil natus vero alias quibusdam error doloribus veniam facilis commodi?</p>
        <h2 className="text-[1.25rem] font-bold my-4">Not Just Cookies</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero error, repellendus enim obcaecati similique delectus aliquid impedit at quod quibusdam. Repellendus ratione dolorem eveniet, minima nam corrupti excepturi magni a laborum officiis eaque doloribus impedit animi architecto, minus natus molestias facere accusamus nihil. Explicabo, dolores.</p>
        <h2 className="text-[1.25rem] font-bold my-4">
          <Link className="text-blue-500 hover:text-red-500 underline" to="/Menu">
            Order Now
          </Link>
        </h2>
      </div>
      <Footer />
    </div>
  );
};

export default About;
