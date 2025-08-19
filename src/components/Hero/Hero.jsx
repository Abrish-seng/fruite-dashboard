import React from "react";
import fruitPlate from "../../assets/fruit-plate.png";
import leaf from "../../assets/leaf.png";
const Hero = () => {
  return (
    <section className="container  shadow-md rounded-lg overflow-hidden">
      <div className=" mx-auto  grid grid-cols-1 md:grid-cols-2 gap-4 justify-items-center ">
        <div className=" drop-shadow py-14 md:py-0 z-10 rounded-lg flex flex-col justify-center items-center relative">
          <div className="text-center flex flex-col space-y-6 justify-center">
            <h1 className="text-4xl font-bold text-center text-gray-800">
            Healthy Fruits, <br />
            Freshly Delivered
          </h1>
          <h2 className="font-bold">Order Now for Fresh Healty life</h2>
          <p className="text-lg  text-gray-600  text-left mb-6">
            Discover a wide variety of fresh fruits delivered right to your doorstep. Enjoy the taste of nature with our handpicked selection of the finest fruits, sourced from local farms and delivered fresh to you.
          </p>
          <button className="bg-pink-700 text-white py-2 px-6 rounded-lg drop-shadow w-auto self-center ">Order Now</button>
          </div>
        </div>
        <div className="flex justify-center mt-8">
          <img
            src={fruitPlate}
            alt="Fresh Fruits"
            className="w-[350px] md:w-[650px] md:h-[500px] max-w-md rounded-lg drop-shadow"
          />
        </div>

      </div>
      <div className="absolute md:top-16 opacity-80 blur-sm rotate-[40deg] right-1/2 z-[-1] text-center">
        <img src={leaf} className="text-center w-48" alt="" />
      </div>
    </section>
  );
};

export default Hero;