import { Outlet } from "react-router";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { useEffect, useState } from "react";
import { Breadcrumbs } from "./components/Breadcrumbs";

export const App = () => {
  const [isFavorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });
  const [cart, setCart] = useState([]);


  const addFavorites = (product) => {
    const isExist = isFavorites.find((item) => item.id === product.id);

    if (!isExist) {
      setFavorites([...isFavorites, { ...product, favorite: true }]);
    } else {
      alert("уже в избранном");
    }
  };

  const removeFavorite = (id) => {
    setFavorites((prev) => prev.filter((item) => item.id !== id));
  };

  const clearFavorites = () => {
    setFavorites([]);
  };

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(isFavorites));
  }, [isFavorites]);

  return (
    <div>
      <Header />
      <Breadcrumbs />
      <Outlet
        context={{ addFavorites, removeFavorite, clearFavorites, isFavorites, cart, setCart }}
      />
      <Footer />
    </div>
  );
};
