import { Link, useNavigate } from "react-router";
import arrowIcon from "../../assets/icons/shape.svg";
import { useEffect, useState } from "react";
import { ProductCart } from "../ProductCart";
import styles from "../../styles/HomePage/PopularProducts.module.scss";

const url = "http://localhost:3000/products";

export const PopularProducts = () => {
  const [isProduct, setProduct] = useState([]);
  const nav = useNavigate();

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
        <h2 className={styles.title}>Покупали раньше</h2>
        <button className={styles.link} onClick={() => nav("/products")}>
          <p>Все покупки</p>
          <div>
            <img src={arrowIcon} alt="right arrow icon" />
          </div>
        </button>
      </div>
      <div className={styles.list}>
        {isProduct &&
          isProduct.map((el) => <ProductCart product={el} key={el.id} />)}
      </div>
    </div>
  );
};
