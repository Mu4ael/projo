import styles from "../styles/ProductCart.module.scss";
import heartIcon from "../assets/icons/heart.svg";
import heartRedIcon from "../assets/icons/Frame 211.svg";
import { useNavigate, useOutletContext } from "react-router";

export const ProductCart = ({ product }) => {
  const nav = useNavigate();
  const navUrl = `/product/${product.id}`;
  const { addFavorites, removeFavorite, cart, setCart } = useOutletContext();

    const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);
    if (exist) return;
    setCart((prev) => [...prev, { ...product, quantity: 1, selected: false }]);
  };

  return (
    <div className={styles.cart}>
      <div className={styles.image}>
        <img
          onClick={() => nav(navUrl)}
          src={product.img}
          alt={product.title}
        />
        {product.favorite ? (
          <button
            onClick={() => removeFavorite(product.id)}
            className={styles.heart}
          >
            <img src={heartRedIcon} alt="heard icon" />
          </button>
        ) : (
          <button
            onClick={() => addFavorites(product)}
            className={styles.heart}
          >
            <img src={heartIcon} alt="heard icon" />
          </button>
        )}
        {product.discount ? (
          <button className={styles.discount}>{product.discount}</button>
        ) : (
          ""
        )}
      </div>
      <div className={styles.container}>
        <div className={styles.price}>
          {product.discount ? (
            <div className={styles.priceDis}>
              <div>
                <p className={styles.priceText}>
                  {product.price -
                    (product.price * Math.abs(parseFloat(product.discount))) /
                      100}{" "}
                  ₽
                </p>
                <p>С картой</p>
              </div>
              <div>
                <p className={styles.price2}>{product.price} ₽</p>
                <p>Обычная</p>
              </div>
            </div>
          ) : (
            <p className={styles.priceText}>{product.price} ₽</p>
          )}
        </div>
        <h3 onClick={() => nav(navUrl)} className={styles.title}>
          {product.name}
        </h3>
        <div className={styles.rating}>
          <img src={product.rating} alt="rating" />
        </div>
        <button onClick={() => addToCart(product)} className={styles.buttonAdd}>В корзину</button>
      </div>
    </div>
  );
};
