import { motion } from "framer-motion";

const dishes = [
  { name: "Truffle Pasta", price: "$40" },
  { name: "Herb Steak", price: "$55" },
  { name: "Golden Soup", price: "$28" },
  { name: "Signature Salmon", price: "$48" },
  { name: "Creamy Risotto", price: "$33" },
  { name: "Royal Dessert", price: "$30" },
];

export default function Menu() {
  return (
    <section id="menu" className="py-20 px-8 max-w-7xl mx-auto text-center">
      <h2 className="font-lux text-4xl text-gold font-semibold">Menu Highlights</h2>

      <div className="grid md:grid-cols-3 gap-8 mt-12">
        {dishes.map((dish, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white"
          >
            <h3 className="font-lux text-2xl text-dark">{dish.name}</h3>
            <p className="text-gold mt-2 font-semibold">{dish.price}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
