import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      className="h-screen flex justify-center items-center text-center bg-cover bg-center px-4"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="bg-dark/40 p-10 rounded-2xl backdrop-blur-md shadow-xl max-w-2xl">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-white font-lux text-5xl font-semibold"
        >
          Luxury Dining Experience
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-white/80 mt-4"
        >
          Taste premium handcrafted dishes prepared by world-class chefs.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.1 }}
          className="mt-6 px-6 py-3 bg-gold text-white rounded-full shadow-lg font-medium"
        >
          Book a Table
        </motion.button>
      </div>
    </section>
  );
}
