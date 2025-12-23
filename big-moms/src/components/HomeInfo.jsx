import CookieGirl from "/images/cookie-girl-photo.webp";
import CookieGirlAlt from "/images/cookie-girl-photo2.webp";

const HomeInfo = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white mt-12 mx-6 md:mx-10 lg:mx-14">
      <div>
        <h1 className="text-3xl md:text-[2.6rem] lg:text-5xl text-left font-bold uppercase mb-6">Big Mom's Cookies</h1>

        <p className="text-left text-[18px] mb-8">Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam, recusandae. Repellat sit quam vero distinctio cumque amet unde praesentium suscipit optio odio? Molestias distinctio numquam in eveniet voluptates natus ad ratione nihil quod labore. Molestiae quis quo error autem, dicta quam ad et. Incidunt similique aut exercitationem itaque?</p>

        <h2 className="text-2xl md:text-3xl lg:text-3xl uppercase font-bold mb-4">Hours of Operation</h2>
        <div className="space-y-1 text-xl mb-14">
          {["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map((day) => (
            <div key={day} className="flex justify-between items-center">
              <span className="font-bold">{day}</span>
              <span>8:00 AM – 8:00 PM</span>
            </div>
          ))}
        </div>

        <h3 className="flex items-center gap-3 whitespace-nowrap text-[1.5rem] md:text-[1.75rem] lg:text-[2.4rem] font-bold uppercase mb-6">1-314-COOKIES (266-5437)</h3>
      </div>

      <div className="relative w-full max-w-md mx-auto group">
        <img src={CookieGirl} className="absolute inset-0 w-full h-auto transition-opacity duration-300 group-hover:opacity-0 cursor-pointer" alt="Young woman with a light brown, curly afro, eating and holding chocolate chip cookies." />
        <img src={CookieGirlAlt} className="w-full h-auto transition-opacity duration-300 opacity-0 group-hover:opacity-100 cursor-pointer" alt="Young woman with a light brown, curly afro, holding a batch of chocolate chip cookies she is about to bite into." />
      </div>
    </div>
  );
};

export default HomeInfo;
