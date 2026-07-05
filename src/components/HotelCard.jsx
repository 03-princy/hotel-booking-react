import { Link } from "react-router-dom";
import { FaStar, FaMapMarkerAlt } from "react-icons/fa";

export default function HotelCard({ hotel }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">

      <img
        src={hotel.thumbnail}
        alt={hotel.name}
        className="w-full h-56 object-cover"
      />

      <div className="p-5">

        <h2 className="text-xl font-bold mb-2">
          {hotel.name}
        </h2>

        <div className="flex items-center text-gray-600 mb-2">
          <FaMapMarkerAlt className="mr-2 text-red-500"/>
          {hotel.location}
        </div>

        <div className="flex justify-between items-center mb-3">

          <span className="text-yellow-500 flex items-center gap-1">
            <FaStar/>
            {hotel.rating}
          </span>

          <span className="font-bold text-blue-600 text-lg">
            ₹{Number(hotel.price).toFixed(0)}
          </span>

        </div>

        <Link
          to={`/hotel/${hotel.id}`}
          className="block bg-blue-600 hover:bg-blue-700 text-center text-white py-2 rounded-lg"
        >
          View Details
        </Link>

      </div>

    </div>
  );
}