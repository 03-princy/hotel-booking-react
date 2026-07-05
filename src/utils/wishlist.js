export const getWishlist = () => {
  return JSON.parse(localStorage.getItem("wishlist")) || [];
};

export const addToWishlist = (hotel) => {
  const list = getWishlist();
  const exists = list.find((h) => h.id === hotel.id);

  if (!exists) {
    list.push(hotel);
    localStorage.setItem("wishlist", JSON.stringify(list));
  }
};

export const removeFromWishlist = (id) => {
  const list = getWishlist().filter((h) => h.id !== id);
  localStorage.setItem("wishlist", JSON.stringify(list));
};