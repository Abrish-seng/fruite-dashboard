
import { motion } from "framer-motion";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-secondary/5  mt-11">
      <div className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Company Info */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-2xl font-bold  mb-4">Fruit Store</h2>
          <p className="text-gray-400">
            Your one-stop shop for fresh fruits and AI-powered fruit monitoring solutions.
          </p>
          <div className="flex space-x-4 mt-4">
            <a href="#" className="hover:text-blue-500 transition duration-300"><FaFacebookF size={20} /></a>
            <a href="#" className="hover:text-pink-500 transition duration-300"><FaInstagram size={20} /></a>
            <a href="#" className="hover:text-blue-400 transition duration-300"><FaTwitter size={20} /></a>
            <a href="#" className="hover:text-blue-600 transition duration-300"><FaLinkedinIn size={20} /></a>
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <h2 className="text-xl font-semibold  mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition duration-300">Home</a></li>
            <li><a href="#" className="hover:text-white transition duration-300"></a>Projects</li>
            <li><a href="#" className="hover:text-white transition duration-300">About Us</a></li>
            <li><a href="#" className="hover:text-white transition duration-300"></a>Contact</li>
            <li><a href="#" className="hover:text-white transition duration-300"></a>Services</li>
          </ul>
        </motion.div>

        {/* Services */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-xl font-semibold  mb-4">Our Services</h2>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition duration-300">Fresh Fruits</a></li>
            <li><a href="#" className="hover:text-white transition duration-300">AI Fruit Monitoring</a></li>
            <li><a href="#" className="hover:text-white transition duration-300">Fruit Delivery</a></li>
            <li><a href="#" className="hover:text-white transition duration-300">Farm Analytics</a></li>
            <li><a href="#" className="hover:text-white transition duration-300">Packing Fruits</a></li>
          </ul>
        </motion.div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1 }}
        >
          <h2 className="text-xl font-semibold  mb-4">Newsletter</h2>
          <p className="text-gray-400 mb-4">
            Subscribe to get the latest updates on Fresh Fruits.
          </p>
          <form className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 rounded-l-md focus:outline-none text-gray-900"
            />
            <button
              type="submit"
              className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-r-md transition duration-300"
            >
              Subscribe
            </button>
          </form>
        </motion.div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700 mt-8 py-4">
        <p className="text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} Fresh Fruit Dashboard. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
