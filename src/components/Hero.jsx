import React from "react";
import heroImg from "../assets/images/hero.jpg";
const Hero = () => {
  return (
    <section className="w-full min-h-screen flex flex-col lg:flex-row">
      <div
        className="flex-1 flex flex-col justify-center px-8 md:px-16 py-16 
                   bg-gradient-to-r from-yellow-200 via-pink-100 to-pink-200"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-wide mb-6">
          LOREM IPSUM
        </h1>

        <p className="text-gray-800 max-w-xl mb-10 leading-relaxed text-md md:text-lg">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus id
          est vitae dolor rhoncus tristique. Maecenas metus quam, rhoncus
          euismod lorem in, sollicitudin viverra eros. Donec dictum luctus quam
          ut tristique. Curabitur nec faucibus purus. Quisque congue sem nec
          justo mollis, in tincidunt erat pretium. Sed pulvinar, massa ac porta
          viverra.
        </p>

        <button className="px-18 py-3 bg-[#ff7070] hover:bg-rose-500 text-white font-medium transition-all w-fit shadow">
          Click Me
        </button>
      </div>

      <div className="flex-1 w-full h-[50vh] lg:h-auto">
        <img
          src={heroImg}
          alt="Hero Burger"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
};

export default Hero;
