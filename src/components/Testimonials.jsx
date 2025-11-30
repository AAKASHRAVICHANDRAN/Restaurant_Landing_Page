import { motion } from "framer-motion";

const reviews = [
  { text: "Absolutely stunning atmosphere and flavors!", name: "Sophia" },
  { text: "One of the most elegant dining experiences.", name: "Daniel" },
  { text: "A perfect blend of taste and class.", name: "Aarav" },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-white px-8 text-center">
      <h2 className="font-lux text-4xl text-gold font-semibold">What Our Guests Say</h2>

      <div className="grid md:grid-cols-3 gap-8 mt-12 max-w-6xl mx-auto">
        {reviews.map((r, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="p-6 bg-cream rounded-2xl shadow-md"
          >
            <p className="italic text-dark/70">"{r.text}"</p>
            <div className="mt-4 font-semibold text-gold">{r.name}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
