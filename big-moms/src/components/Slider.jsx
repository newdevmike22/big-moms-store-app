import { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { RxDotFilled } from "react-icons/rx";

import Cookie1 from "/images/chocolate-chip-cookies.webp";
import Cookie2 from "/images/double-chocolate-chip-cookies.webp";
import Cookie3 from "/images/oatmeal-raisin-cookies.webp";
import Cookie4 from "/images/peanut-butter-cookies.webp";
import Cookie5 from "/images/ginger-bread-cookies.webp";

const Slider = () => {
  const slides = [
    { url: Cookie1, alt: "A plate of chocolate chip cookies." },
    { url: Cookie2, alt: "A plate of chocolate chocolate chip cookies with a glass of milk." },
    { url: Cookie3, alt: "A plate of oatmeal raisin cookies lightly dusted with powdered sugar." },
    { url: Cookie4, alt: "A plate of peanut butter cookies." },
    { url: Cookie5, alt: "A plate of gingerbread cookies shaped as gingerbread men and Christmas trees with a glass of milk." },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  const changeSlide = (newIndex) => {
    setIsFading(true);

    setTimeout(() => {
      setCurrentIndex(newIndex);
      setIsFading(false);
    }, 300);
  };

  const nextSlide = () => {
    changeSlide(currentIndex === slides.length - 1 ? 0 : currentIndex + 1);
  };

  const prevSlide = () => {
    changeSlide(currentIndex === 0 ? slides.length - 1 : currentIndex - 1);
  };

  const goToSlide = (index) => {
    changeSlide(index);
  };

  /* 🔁 Auto slide */
  useEffect(() => {
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <div className="max-w-[1400px] h-[500px] md:h-[600px] w-full m-auto px-0 relative group">
      {/* Slide */}
      <div
        style={{ backgroundImage: `url(${slides[currentIndex].url})` }}
        className={`w-full h-full bg-center bg-cover
          transition-opacity duration-300 ease-in-out
          ${isFading ? "opacity-50" : "opacity-100"}`}
      />

      {/* Left Arrow */}
      <div aria-label="Previous slide" role="button" className="hidden group-hover:block absolute top-1/2 -translate-y-1/2 left-5 bg-black/30 p-2 rounded-full cursor-pointer">
        <FaChevronLeft onClick={prevSlide} size={30} className="text-white" />
      </div>

      {/* Right Arrow */}
      <div aria-label="Next slide" role="button" className="hidden group-hover:block absolute top-1/2 -translate-y-1/2 right-5 bg-black/30 p-2 rounded-full cursor-pointer">
        <FaChevronRight onClick={nextSlide} size={30} className="text-white" />
      </div>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`text-3xl cursor-pointer transition-colors duration-300
        ${currentIndex === index ? "text-red-600" : "text-gray-400"}`}
          >
            <RxDotFilled />
          </button>
        ))}
      </div>
    </div>
  );
};

export default Slider;
