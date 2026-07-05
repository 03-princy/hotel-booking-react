import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const toggleDark = () => {
    document.documentElement.classList.toggle("dark");
  };

  return (
    <nav className="bg-blue-600 dark:bg-gray-900 text-white px-6 py-4">

      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="font-bold text-xl">
          HotelBook
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8">
          <Link to="/">Home</Link>
          <Link to="/hotels">Hotels 🏨</Link>
          <Link to="/wishlist">Wishlist ❤️</Link>
          <Link to="/booking">Booking 🛒</Link>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">

          <button
            onClick={toggleDark}
            className="bg-white text-black px-3 py-1 rounded"
          >
            🌙
          </button>

          {/* Hamburger */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>

        </div>

      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden mt-4 flex flex-col gap-3 bg-blue-700 p-4 rounded">
          <Link onClick={() => setOpen(false)} to="/">Home</Link>
          <Link onClick={() => setOpen(false)} to="/hotels">Hotels</Link>
          <Link onClick={() => setOpen(false)} to="/wishlist">Wishlist ❤️</Link>
          <Link onClick={() => setOpen(false)} to="/booking">Booking</Link>
        </div>
      )}

    </nav>
  );
}