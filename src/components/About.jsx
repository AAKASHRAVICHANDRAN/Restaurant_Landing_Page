import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-20 px-8 max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
      
      <motion.img
        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
        className="rounded-3xl shadow-xl"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
      />

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="flex flex-col justify-center"
      >
        <h2 className="font-lux text-4xl text-gold font-semibold">About Us</h2>
        <p className="mt-4 text-dark/80 leading-relaxed">
          Le Classique blends premium ingredients with innovative cooking techniques
          to craft an unforgettable dining experience. Our chefs curate exquisite flavors
          inspired by timeless classics and modern artistry.
        </p>
      </motion.div>

    </section>
  );
}
