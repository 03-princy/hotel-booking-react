import axios from "axios";

const API = axios.create({
  baseURL: "https://demohotelsapi.pythonanywhere.com",
});

export const getHotels = async () => {
  const res = await API.get("/hotels/");
  return res.data.data;
};

export const getHotelById = async (id) => {
  const res = await API.get(`/hotels/`);
  const hotel = res.data.data.find((h) => h.id == id);
  return hotel;
};

export default API;