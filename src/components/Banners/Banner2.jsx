import { useRef } from "react";
import fruiteSplash from "../../assets/fruits-splash.png";
import { motion, useInView } from "framer-motion";

const Banner2 = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section className="container bg-secondary bg-opacity-10 ">
      <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 items-center">
        <div>
          <motion.img
            src={fruiteSplash}
            alt=""
            className="max-w-[400px] h-auto max-h-[450px] rounded-lg"
            initial={{ x: -100, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </div>
        <div className="text-center md:text-left space-y-6 max-w-[400px]">
          <motion.h1
            className="font-poppins text-5xl font-bold"
            initial={{ y: 50, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            BRAND INFO
          </motion.h1>
          <motion.p
            className="text-gray-600"
            initial={{ y: 50, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolore nam
            eaque atque quam, impedit aut sit quo voluptatem ex fugiat maxime,
            quas dolor voluptates hic quis culpa nisi, accusamus omnis!
          </motion.p>
          <motion.p
            className="text-gray-600"
            initial={{ y: 50, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum
            perspiciatis voluptatem ullam. Quas, expedita voluptates veniam
            doloremque, est dolorum magnam omnis possimus dolores tempore
            cumque, voluptatem quos repellat earum facilis!
          </motion.p>
          <motion.button
            className="bg-pink-700 text-white py-2 px-6 rounded-lg drop-shadow w-auto self-center  font-bold"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            Learn More
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default Banner2;