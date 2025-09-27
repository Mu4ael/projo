import { Link, useNavigate } from "react-router";
import arrowIcon from "../../assets/icons/shape.svg";
import { useEffect, useState } from "react";
import { ProductCart } from "../ProductCart";
import styles from "../../styles/HomePage/ProductPromotion.module.scss";

const url = "http://localhost:3000/products";

export const ProductPromotion = () => {
  const [isProduct, setProduct] = useState([]);
  const nav = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch(url);
      const data = await res.json();
      const items = await data.filter((el) => el.discount).slice(0, 4);
      setProduct(items);
    };
    fetchProducts();
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.head}>
        <h2 className={styles.title}>Акции</h2>
        <button
          className={styles.link}
          onClick={() => nav("/products", { state: true })}
        >
          <p>Все акции</p>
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
