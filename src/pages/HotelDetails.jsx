import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getHotelById } from "../services/api";
import Loader from "../components/Loader";

export default function HotelDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mainImg, setMainImg] = useState("");

  useEffect(() => {
    const fetchHotel = async () => {
      setLoading(true);
      const data = await getHotelById(id);
      setHotel(data);
      setMainImg(data?.thumbnail);
      setLoading(false);
    };

    fetchHotel();
  }, [id]);

  if (loading) return <Loader />;
  if (!hotel) return <h1 className="text-center mt-10">Hotel not found</h1>;

  return (
    <div className="max-w-6xl mx-auto p-5">

      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="mb-5 text-blue-600"
      >
        ← Back
      </button>

      {/* Main Image */}
      <img
        src={mainImg}
        className="w-full h-[400px] object-cover rounded-xl"
      />

      {/* Thumbnails */}
      <div className="flex gap-2 mt-3 overflow-x-auto">
        {hotel.photos?.slice(0, 6).map((img, i) => (
          <img
            key={i}
            src={img}
            onClick={() => setMainImg(img)}
            className="w-24 h-20 object-cover rounded cursor-pointer border hover:scale-105 transition"
          />
        ))}
      </div>

      {/* Info */}
      <div className="mt-6">

        <h1 className="text-3xl font-bold">{hotel.name}</h1>

        <p className="text-gray-600 mt-2">{hotel.location}</p>

        <p className="mt-4 text-gray-700 leading-6">
          {hotel.description}
        </p>

        <div className="flex justify-between items-center mt-6">

          <div className="text-xl font-bold text-green-600">
            ₹{Number(hotel.price).toFixed(0)} / night
          </div>

          <div className="text-yellow-500 font-bold">
            ⭐ {hotel.rating}
          </div>

        </div>

        {/* Book Button */}
        <button
          onClick={() => navigate("/booking")}
          className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Book Now
        </button>

      </div>

    </div>
  );
}