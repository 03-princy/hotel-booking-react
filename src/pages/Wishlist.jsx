import { useEffect, useState } from "react";
import { getWishlist, removeFromWishlist } from "../utils/wishlist";
import HotelCard from "../components/HotelCard";
import toast from "react-hot-toast";

export default function Wishlist() {
  const [list, setList] = useState([]);

  useEffect(() => {
    setList(getWishlist());
  }, []);

  const handleRemove = (id) => {
    removeFromWishlist(id);
    setList(getWishlist());
    toast.success("Removed from Wishlist");
  };

  return (
    <div className="max-w-7xl mx-auto p-5 min-h-screen bg-white dark:bg-gray-900 text-black dark:text-white">

      <h1 className="text-3xl font-bold mb-6">
        ❤️ My Wishlist
      </h1>

      {list.length === 0 ? (
        <p>No hotels in wishlist</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((hotel) => (
            <div key={hotel.id} className="relative">

              <HotelCard hotel={hotel} />

              <button
                onClick={() => handleRemove(hotel.id)}
                className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 rounded"
              >
                ✕
              </button>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}