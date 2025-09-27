import { useLocation } from "react-router";
import styles from "../styles/AllProducts.module.scss";
import { useEffect, useState } from "react";
import { ProductCart } from "../components/ProductCart";

const url = "http://localhost:3000/products";

export const AllProducts = () => {
  const { state } = useLocation();

  const [isProduct, setProduct] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch(url);
      const data = await res.json();
      if (state) {
        const items = await data.filter((el) => el.discount);
        setProduct(items);
      } else {
        setProduct(data);
      }
    };
    fetchProducts();
  }, [state]);

  return (
    <div className={styles.container}>
      <h1>{state ? "Акции" : "Все продукты"}</h1>
      <div className={styles.list}>
        {isProduct &&
          isProduct.map((el) => <ProductCart key={el.id} product={el} />)}
      </div>
    </div>
  );
};
