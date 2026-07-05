import { createContext, useContext, useEffect, useState } from "react";
import { getHotels } from "../services/api";

const HotelContext = createContext();

export const HotelProvider = ({ children }) => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHotels = async () => {
    try {
      setLoading(true);
      const data = await getHotels();
      setHotels(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  return (
    <HotelContext.Provider
      value={{
        hotels,
        loading,
        fetchHotels,
      }}
    >
      {children}
    </HotelContext.Provider>
  );
};

export const useHotels = () => useContext(HotelContext);