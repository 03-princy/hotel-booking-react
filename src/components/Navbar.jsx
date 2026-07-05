import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">
        <Link
          to="/"
          className="text-2xl font-bold"
        >
          HotelBook
        </Link>

        <div className="flex gap-6">
          <Link to="/">Home</Link>

          <Link to="/hotels">Hotels</Link>

          <Link to="/booking">Booking</Link>
        </div>
      </div>
    </nav>
  );
}