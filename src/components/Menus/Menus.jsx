import  { useRef } from "react";
import { motion, useInView } from "framer-motion";
import bannerBg from "../../assets/banner-bg.jpg";
import { b, head } from "framer-motion/client";
const Menus = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  // Using a background image for the banner
  const bannerStyle = {
    backgroundImage: `url(${bannerBg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    height: "100vh",
  };
  return (
    <section className="container mt-8">
      <div
        style={bannerStyle}
        ref={ref}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 items-center rounded-3xl h-auto max-h-[500px]"
      >
        <div></div>
        <div className="text-center md:text-left space-y-6 max-w-[400px]">
          <motion.h1
            className="font-poppins text-5xl font-bold"
            initial={{ x: 100, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Get Support
          </motion.h1>
          <motion.p
            className="text-gray-600"
            initial={{ x: 100, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 1 }}
          >
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolore nam
            eaque atque quam, impedit aut sit quo voluptatem
          </motion.p>
          <motion.p
            className="text-gray-600"
            initial={{ x: 100, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 1.5 }}
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum
            perspiciatis voluptatem ullam. Quas, expedita voluptates veniam
          </motion.p>
          <motion.button
            className="bg-pink-700 text-white py-2 px-6 rounded-lg  w-auto self-center  font-bold"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            Download App
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default Menus;
