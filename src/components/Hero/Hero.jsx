import { useRef} from "react";
import fruitPlate from "../../assets/fruit-plate.png";
import leaf from "../../assets/leaf.png";
import { motion,useInView } from "framer-motion";

const Hero = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section ref ={ref} className="container drop-shadow rounded-lg overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: -100 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1 }}
        className="mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 justify-items-center"
      >
        <div className="drop-shadow py-14 md:py-0 z-10 rounded-lg flex flex-col justify-center items-center relative ">
          <div className="text-center flex flex-col space-y-6 justify-center">
            <motion.h1
              initial={{ x: -100, opacity: 0 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 3, delay: 0.5 }}
              className="text-4xl font-bold text-center text-gray-800"
            >
              Healthy Fruits, <br />
              Freshly Delivered
            </motion.h1>
            <motion.h2
              initial={{ x: -100, opacity: 0 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, delay: 0.8 }}
              className=" text-2xl"
            >
              Order Now for Fresh Healty life
            </motion.h2>
            <motion.p
              initial={{ x: -100, opacity: 0 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, delay: 1.5 }}
              className="text-lg text-gray-600 text-left mb-6 md:w-[400px]"
            >
              Discover a wide variety of fresh fruits delivered right to your doorstep. Enjoy the taste of nature with our handpicked selection of the finest fruits, sourced from local farms and delivered fresh to you.
            </motion.p>
            <button className="bg-pink-700 text-white py-2 px-6 rounded-lg drop-shadow w-auto self-center transition duration-300 hover:scale-110 font-bold">
              Order NOW
             </button>
          </div>
        </div>
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1.2, delay: 3 }}
          className="flex justify-center mt-8"
        >
          <img
            src={fruitPlate}
            alt="Fresh Fruits"
            className="w-[350px] md:w-[650px] md:h-[500px] max-w-md rounded-lg drop-shadow"
          />
        </motion.div>
      </motion.div>
      <div className="absolute md:top-16 opacity-80 blur-sm rotate-[40deg] right-1/2 z-[-1] text-center">
        <img src={leaf} className="text-center w-48" alt="" />
      </div>
    </section>
  );
};

export default Hero;