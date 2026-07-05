import { useEffect, useState } from "react";
import { useHotels } from "../context/HotelContext";
import HotelCard from "../components/HotelCard";
import HotelCardSkeleton from "../components/HotelCardSkeleton";

export default function Hotels() {
  const { hotels, loading } = useHotels();

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All");
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);

  const perPage = 12;

  // Unique locations
  const locations = ["All", ...new Set(hotels.map((h) => h.location))];

  // Filtering
  const filtered = hotels
    .filter((h) =>
      h.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((h) =>
      location === "All" ? true : h.location === location
    )
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      return 0;
    });

  // Pagination
  const totalPages = Math.ceil(filtered.length / perPage);

  const paginated = filtered.slice(
    (page - 1) * perPage,
    page * perPage
  );

  useEffect(() => {
    setPage(1);
  }, [search, location, sort]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-5 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 9 }).map((_, i) => (
          <HotelCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-5 min-h-screen bg-white dark:bg-gray-900 text-black dark:text-white">
      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search hotels..."
          className="border p-2 rounded w-full dark:bg-gray-800 dark:border-gray-700"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border p-2 rounded dark:bg-gray-800 dark:border-gray-700"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        >
          {locations.map((loc, i) => (
            <option key={i} value={loc}>
              {loc}
            </option>
          ))}
        </select>

        <select
          className="border p-2 rounded dark:bg-gray-800 dark:border-gray-700"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="low">Price Low → High</option>
          <option value="high">Price High → Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {/* Hotels Grid / Empty State */}
      {paginated.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="text-6xl mb-4">🏨</div>

          <h2 className="text-2xl font-bold mb-2">
            No Hotels Found
          </h2>

          <p className="text-gray-500 dark:text-gray-400">
            Try changing your search or filters.
          </p>

          <button
            onClick={() => {
              setSearch("");
              setLocation("All");
              setSort("");
            }}
            className="mt-4 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginated.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-8 gap-2 flex-wrap">
              <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Prev
              </button>

              {[...Array(totalPages).keys()].map((num) => (
                <button
                  key={num}
                  onClick={() => setPage(num + 1)}
                  className={`px-3 py-1 border rounded ${
                    page === num + 1
                      ? "bg-blue-600 text-white"
                      : ""
                  }`}
                >
                  {num + 1}
                </button>
              ))}

              <button
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}