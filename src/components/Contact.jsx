export default function Contact() {
  return (
    <section id="contact" className="py-20 px-8 max-w-4xl mx-auto text-center">
      <h2 className="font-lux text-4xl text-gold font-semibold">Reserve a Table</h2>

      <form className="mt-10 grid gap-6 md:grid-cols-2">
        <input className="p-4 rounded-xl bg-white border" placeholder="Name" />
        <input className="p-4 rounded-xl bg-white border" placeholder="Phone" />
        <input className="p-4 rounded-xl bg-white border" type="date" />
        <input className="p-4 rounded-xl bg-white border" type="time" />

        <button className="md:col-span-2 bg-gold text-white py-3 rounded-xl shadow-lg mt-4 hover:opacity-90">
          Book Now
        </button>
      </form>
    </section>
  );
}
