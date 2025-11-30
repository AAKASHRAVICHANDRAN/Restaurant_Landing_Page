export default function Navbar() {
  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-cream/70 backdrop-blur-md shadow-sm px-8 py-4 flex justify-between items-center">
      <h1 className="font-lux text-2xl text-gold font-semibold">Le Classique</h1>

      <div className="space-x-6 text-dark font-medium hidden md:flex">
        <a href="#about" className="hover:text-gold duration-300">About</a>
        <a href="#menu" className="hover:text-gold duration-300">Menu</a>
        <a href="#testimonials" className="hover:text-gold duration-300">Reviews</a>
        <a href="#contact" className="hover:text-gold duration-300">Contact</a>
      </div>
    </nav>
  );
}
