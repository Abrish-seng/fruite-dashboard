import { useRef } from "react";
import fruit from "../../utility/Banner";
import { motion, useInView } from "framer-motion";

const Banner = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section className="container py-18 overflow-hidden mb-8">
      <div>
        <h1 className="text-2xl font-poppins font-bold py-9">Our Menus</h1>
        <ul ref={ref} className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
          {fruit.map((item) => (
            <motion.li
              key={item.id}
              initial={{ x: 100, opacity: 0 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, delay: item.id * 0.8 }}
              whileHover={{ scale: 1.07, x: 8 }}
              className="flex items-center gap-4 rounded-lg bg-white p-4 shadow-md hover:shadow-lg transition-shadow duration-300  min-h-[100px] min-w-[250px]"
            >
              <motion.img
                src={item.image}
                alt={item.title}
                initial={{ y: 20, opacity: 0 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: item.id * 0.35 }}
                whileHover={{ scale: 1.2, y: -10 }}
                style={{ width: "65px", marginTop: "-60px" }}
              />
              <div>
                <h2 className="font-bold">{item.title}</h2>
                <p>{item.price}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Banner;