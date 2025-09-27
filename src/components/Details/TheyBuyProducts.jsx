import { useEffect, useState } from "react";
import { ProductCart } from "../ProductCart";
import styles from "../../styles/Details/TheyBuyProducts.module.scss";

const url = "http://localhost:3000/products";

export const TheyBuyProducts = () => {
  const [isProduct, setProduct] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch(url);
      const data = await res.json();
      const items = await data.filter((el) => !el.discount).slice(-4);
      setProduct(items);
    };
    fetchProducts();
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.head}>
        <h2 className={styles.title}>С этим товаров мокупают</h2>
      </div>
      <div className={styles.list}>
        {isProduct &&
          isProduct.map((el) => <ProductCart product={el} key={el.id} />)}
      </div>
    </div>
  );
};
