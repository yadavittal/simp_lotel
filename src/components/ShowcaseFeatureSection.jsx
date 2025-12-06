import React from "react";
import img1 from "../assets/images/food.jpg";
import img3 from "../assets/images/street.jpg";
import img4 from "../assets/images/street1.jpg";
import rightArrow from "../assets/images/rightArrow.png";

const ShowcaseFeatureSection = () => {
  return (
    <section className="w-full min-h-screen bg-gradient-to-br from-yellow-200 via-pink-200 to-pink-300 flex flex-col lg:flex-row items-center justify-center px-6 lg:px-20 py-16 gap-12">
      <div className="grid grid-cols-2 gap-6 w-full max-w-xl">
        <img
          src={img4}
          alt="grid-1"
          className="w-full h-56 object-cover rounded-md"
        />

        <img
          src={img1}
          alt="grid-2"
          className="row-span-2 w-full h-full object-cover rounded-md"
        />

        <img
          src={img3}
          alt="grid-3"
          className="w-full h-56 object-cover rounded-md"
        />
      </div>

      <div className="bg-[#ff7070] py-12 px-10 rounded-md shadow-lg max-w-xl w-full">
        <p className="uppercase text-sm font-medium tracking-wide text-gray-800 mb-3">
          Lorem Ipsum
        </p>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide text-black mb-6 leading-tight">
          LOREM IPSUM <br />
          SET ADEMIR
        </h1>

        <button className="flex items-center gap-2 text-lg font-semibold text-black hover:text-gray-900 transition-all">
          Click
          <span className="text-xl">
            <img src={rightArrow} alt="" />
          </span>
        </button>
      </div>
    </section>
  );
};

export default ShowcaseFeatureSection;
