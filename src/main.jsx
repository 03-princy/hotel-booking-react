import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import App from "./App";
import "./index.css";
import { HotelProvider } from "./context/HotelContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <HotelProvider>
      <Toaster position="top-right" />
      <App />
    </HotelProvider>
  </BrowserRouter>
);