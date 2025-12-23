import { supabase } from "../lib/supabase";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

import ChocolateChip from "/images/chocolate-chip-cookies.webp";
import DoubleChocolate from "/images/double-chocolate-chip-cookies.webp";
import OatmealRaisin from "/images/oatmeal-raisin-cookies.webp";
import PeanutButter from "/images/peanut-butter-cookies.webp";
import GingerBread from "/images/ginger-bread-cookies.webp";
import Nutella from "/images/Nutella-Cookie.webp";
import CaramelChip from "/images/caramel-chip.webp";
import MMCookie from "/images/m-m-cookies.webp";
import SugarCookie from "/images/sugar-cookies.webp";
import Shortbread from "/images/shortbread-cookies.webp";
import Oatmeal from "/images/oatmeal-cookies.webp";
import Kiss from "/images/kiss-cookies.webp";

const Menu = ({ onSignIn, cartCount }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session) setUser(session.user);
    };
    getUser();
  }, []);

  const cookies = [
    {
      imgSrc: ChocolateChip,
      alt: "A decadent plate of deluxe chocolate chip cookies.",
      title: `Chocolate Chip`,
      info: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nesciunt eius aliquid itaque et dicta tenetur, accusamus a eligendi quasi quibusdam.",
      order: "ADD TO ORDER",
      id: "id1",
      price: 1.99,
    },
    {
      imgSrc: DoubleChocolate,
      alt: "Double chocolate chip cookies stacked on a plate next to a glass of cold milk.",
      title: `Double Chocolate`,
      info: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nesciunt eius aliquid itaque et dicta tenetur, accusamus a eligendi quasi quibusdam.",
      order: "ADD TO ORDER",
      id: "id2",
      price: 2.99,
    },
    {
      imgSrc: OatmealRaisin,
      alt: "Freshly baked oatmeal raisin cookies dusted with powdered sugar, stacked tightly on a round serving platter.",
      title: `Oatmeal Raisin`,
      info: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nesciunt eius aliquid itaque et dicta tenetur, accusamus a eligendi quasi quibusdam.",
      order: "ADD TO ORDER",
      id: "id3",
      price: 1.99,
    },
    {
      imgSrc: PeanutButter,
      alt: "Classic peanut butter cookies with fork-pressed crosshatch patterns.",
      title: `Peanut Butter`,
      info: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nesciunt eius aliquid itaque et dicta tenetur, accusamus a eligendi quasi quibusdam.",
      order: "ADD TO ORDER",
      id: "id4",
      price: 1.99,
    },
    {
      imgSrc: GingerBread,
      alt: "Decorated gingerbread man, star, and Christmas tree cookies on a brown plate with a glass of milk.",
      title: `Ginger Bread`,
      info: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nesciunt eius aliquid itaque et dicta tenetur, accusamus a eligendi quasi quibusdam.",
      order: "ADD TO ORDER",
      id: "id5",
      price: 1.99,
    },
    {
      imgSrc: Nutella,
      alt: "Warm Nutella-filled chocolate chip cookies with a gooey center on a holiday plate.",
      title: `Nutella Cookie`,
      info: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nesciunt eius aliquid itaque et dicta tenetur, accusamus a eligendi quasi quibusdam.",
      order: "ADD TO ORDER",
      id: "id6",
      price: 2.99,
    },
    {
      imgSrc: CaramelChip,
      alt: "Stack of thick, golden chocolate chip cookies with melted caramel squares and chocolate chips on a white plate.",
      title: `Caramel Chip`,
      info: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nesciunt eius aliquid itaque et dicta tenetur, accusamus a eligendi quasi quibusdam.",
      order: "ADD TO ORDER",
      id: "id7",
      price: 2.99,
    },
    {
      imgSrc: MMCookie,
      alt: "Close-up of baked M&M cookies on a plate showing the colorful candies embedded into them.",
      title: `M&M Cookie`,
      info: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nesciunt eius aliquid itaque et dicta tenetur, accusamus a eligendi quasi quibusdam.",
      order: "ADD TO ORDER",
      id: "id8",
      price: 1.99,
    },
    {
      imgSrc: SugarCookie,
      alt: "Colorful decorated sugar cookies with heart and star shapes, pastel icing, and sprinkles arranged on a white plate.",
      title: `Sugar Cookie`,
      info: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nesciunt eius aliquid itaque et dicta tenetur, accusamus a eligendi quasi quibusdam.",
      order: "ADD TO ORDER",
      id: "id9",
      price: 1.99,
    },
    {
      imgSrc: Shortbread,
      alt: "Buttery shortbread cookies in classic shapes, lightly golden and topped with sparkling sugar, arranged on a rustic plate.",
      title: `Shortbread Cookie`,
      info: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nesciunt eius aliquid itaque et dicta tenetur, accusamus a eligendi quasi quibusdam.",
      order: "ADD TO ORDER",
      id: "id10",
      price: 1.99,
    },
    {
      imgSrc: Oatmeal,
      alt: "Golden oatmeal cookies with visible rolled oats and crisp edges stacked on a white plate, showcasing rustic texture and baked detail.",
      title: `Oatmeal Cookie`,
      info: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nesciunt eius aliquid itaque et dicta tenetur, accusamus a eligendi quasi quibusdam.",
      order: "ADD TO ORDER",
      id: "id11",
      price: 1.99,
    },
    {
      imgSrc: Kiss,
      alt: "Sugar cookies topped with chocolate kiss candies arranged on a plate, showing crackled texture and golden baked finish.",
      title: `Kiss Cookie`,
      info: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nesciunt eius aliquid itaque et dicta tenetur, accusamus a eligendi quasi quibusdam.",
      order: "ADD TO ORDER",
      id: "id12",
      price: 2.99,
    },
  ];

  const handleAddToCart = async (product) => {
    if (!user) {
      alert("Please sign in first");
      return;
    }

    const { error } = await supabase.from("cart_items").upsert(
      {
        user_id: user.id,
        product_id: product.id,
        title: product.title,
        imgSrc: product.imgSrc,
        quantity: 1,
        price: product.price,
      },
      { onConflict: ["user_id", "product_id"] }
    );

    if (error) console.error(error);
    else navigate("/cart");
  };

  return (
    <>
      <Navigation onSignIn={onSignIn} cartCount={cartCount} />
      <div className="mt-10 mb-4">
        <h1 className="text-center text-4xl md:text-5xl lg:text-6xl uppercase font-bold">Big Mom's Menu</h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mx-6 sm:mx-10 lg:mx-16 my-6">
        {cookies.map(({ id, title, imgSrc, alt, info, price, order }) => (
          <div key={id} className="border rounded shadow p-4 flex flex-col items-center bg-white">
            <div className="w-[100%] h-[auto] flex items-center justify-center mb-4">
              <img src={imgSrc} alt={alt} className="object-contain" />
            </div>

            <h2 className="text-[1.75rem] font-bold text-center mb-2 uppercase">{title}</h2>

            <p className="text-base sm:text-lg lg:text-xl text-left py-4 mb-2">{info}</p>
            <p className="text-base sm:text-lg lg:text-xl text-left py-4 mb-2 font-semibold">Price: ${price.toFixed(2)}</p>

            <button className="w-full bg-[#bf0404] text-white text-[1.25rem] font-bold px-6 py-4 rounded hover:bg-gray-800 transition" onClick={() => handleAddToCart({ id, title, imgSrc, price })}>
              {order}
            </button>
          </div>
        ))}
      </div>
      <Footer />
    </>
  );
};

export default Menu;
