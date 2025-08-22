import  { useRef } from "react";
import fruitPlate2 from "../../assets/fruit-plate2.png";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
const Banner3 = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section className="container mt-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 items-center max-h-[500px">
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          ref={ref}
          className="text-center md:text-left space-y-6 max-w-[400px]"
        >
          <motion.h1
            initial={{ x: -100, opacity: 0 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 1 }}
            whileHover={{ scale: 1.07, x: 8 }}
            className="font-poppins text-5xl font-bold"
          >
            BRAND INFO
          </motion.h1>
          <motion.p
            initial={{ x: -100, opacity: 0 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 2 }}
            whileHover={{ scale: 1.07, x: 8 }}
          >
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolore nam
            eaque atque quam, impedit aut sit quo voluptatem ex fugiat maxime,
            quas dolor voluptates hic quis culpa nisi, accusamus omnis!
          </motion.p>
          <motion.p
            initial={{ x: -100, opacity: 0 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 3 }}
            whileHover={{ scale: 1.07, x: 8 }}
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum
            perspiciatis voluptatem ullam. Quas, expedita voluptates veniam
            doloremque, est dolorum magnam omnis possimus dolores tempore
            cumque, voluptatem quos repellat earum facilis!
          </motion.p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="bg-pink-700 text-white px-4 py-2 rounded"
          >
            Learn More
          </motion.button>
        </motion.div>
        <div>
          <motion.img
          initial={{ x: 100, opacity: 0 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 2 }}
            src={fruitPlate2}
            alt=""
            className="max-w-[400px] h-auto max-h-[450px] rounded-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default Banner3;
