import { Link } from "react-router-dom";
import { useHotels } from "../context/HotelContext";
import Loader from "../components/Loader";
import HotelCard from "../components/HotelCard";
import HotelCardSkeleton from "../components/HotelCardSkeleton";

export default function Home() {
  const { hotels, loading } = useHotels();


  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-black dark:text-white">
      <section className="bg-blue-700 text-white">
        <div className="max-w-7xl mx-auto py-28 px-6">
          <h1 className="text-6xl font-bold">
            Find Your Dream Hotel
          </h1>

          <p className="mt-6 text-xl">
            Choose from 499 premium hotels across India.
          </p>

          <Link
            to="/hotels"
            className="inline-block mt-8 bg-white text-blue-700 px-8 py-3 rounded-lg font-bold"
          >
            Explore Hotels
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto py-14 px-5">
        <h2 className="text-4xl font-bold mb-8">
          Featured Hotels
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hotels.slice(0, 6).map((hotel) => (
            <HotelCard
              key={hotel.id}
              hotel={hotel}
            />
          ))}
        </div>
      </section>
    </div>
  );
}