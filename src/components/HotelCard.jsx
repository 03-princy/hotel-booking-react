import { Link } from "react-router-dom";
import { FaStar, FaMapMarkerAlt } from "react-icons/fa";
import { addToWishlist } from "../utils/wishlist";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

export default function HotelCard({ hotel }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl"
    >
      <div className="overflow-hidden">
        <img
            src={hotel.thumbnail}
            alt={hotel.name}
            loading="lazy"
            className="w-full h-56 object-cover transition duration-300 hover:scale-110"
        />
     </div>

      <div className="p-5">
        <h2 className="text-xl font-bold mb-2">
          {hotel.name}
        </h2>

        <div className="flex items-center text-gray-600 dark:text-gray-300 mb-2">
          <FaMapMarkerAlt className="mr-2 text-red-500" />
          {hotel.location}
        </div>

        <div className="flex justify-between items-center mb-3">
          <span className="text-yellow-500 flex items-center gap-1">
            <FaStar />
            {hotel.rating}
          </span>

          <span className="font-bold text-blue-600 text-lg">
            ₹{Number(hotel.price).toFixed(0)}
          </span>
        </div>

        <div className="mt-4 flex gap-3">
          <Link
            to={`/hotel/${hotel.id}`}
            className="flex-1 text-center bg-gradient-to-r from-blue-600 to-blue-700
                       hover:from-blue-700 hover:to-blue-800
                       text-white py-2.5 rounded-lg font-semibold
                       transition duration-300 shadow-md hover:shadow-lg
                       active:scale-[0.98]"
          >
            View Details
          </Link>

          <button
            onClick={() => {
              addToWishlist(hotel);
              toast.success("Added to Wishlist ❤️");
            }}
            className="w-12 flex items-center justify-center
                       border border-pink-400 text-pink-500
                       rounded-lg hover:bg-pink-500 hover:text-white
                       transition duration-300 shadow-sm hover:shadow-md
                       active:scale-[0.95]"
          >
            ❤️
          </button>
        </div>
      </div>
    </motion.div>
  );
}