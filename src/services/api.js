import axios from "axios";

const API = axios.create({
  baseURL: "https://demohotelsapi.pythonanywhere.com",
});

export const getHotels = async () => {
  const res = await API.get("/hotels/");
  return res.data.data;
};

export default API;