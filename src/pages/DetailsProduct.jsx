import { useEffect, useState } from "react";
import { useNavigate, useOutletContext, useParams } from "react-router";
import { ProductPromotion } from "../components/HomePage/ProductPromotion";
import styles from "../styles/DetailsProduct.module.scss";
import shareIcon from "../assets/icons/share-2.svg";
import liveIcon from "../assets/icons/heart.svg";
import infoIcon from "../assets/icons/info.svg";
import cartIcon from "../assets/icons/shopping-cart.svg";
import atomIcon from "../assets/icons/atom.svg";
import bellIcon from "../assets/icons/bell-off.svg";
import { TheyBuyProducts } from "../components/Details/TheyBuyProducts";

export const DetailsProduct = () => {
  const { id } = useParams();
  const [isProduct, setProduct] = useState({});
  const [isProducts, setProducts] = useState([]);
  const [isMainImage, setMainImage] = useState(0);
  const { addFavorites, cart, setCart } = useOutletContext();
  const nav = useNavigate();

  const url = `http://localhost:3000/products`;

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`${url}/${id}`);
        if (!res.ok) {
          throw new Error(`Ошибка: ${res.status} ${res.statusText}`);
        }
        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.error("Ошибка при загрузке продукта:", error);
        setProduct(null);
      }
    };
    fetchProduct();
    const fetchProducts = async () => {
      try {
        const res = await fetch(url);
        if (!res.ok) {
          throw new Error(`Ошибка: ${res.status} ${res.statusText}`);
        }
        const data = await res.json();
        const items = await data.slice(0, 4);
        setProducts(items);
      } catch (error) {
        console.error("Ошибка при загрузке продукта:", error);
        setProducts(null);
      }
    };
    fetchProducts();
  }, [id, url]);

    const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);
    if (exist) return;
    setCart((prev) => [...prev, { ...product, quantity: 1, selected: false }]);
  };

  return (
    <div className={styles.container}>
      {isProduct && (
        <div className={styles.wrapper}>
          <h1>{isProduct.name}</h1>
          <div className={styles.otherInfo}>
            <p className={styles.ark}>{isProduct.article}</p>
            <div className={styles.rating}>
              <div className={styles.ratingImg}>
                <img src={isProduct.rating} alt="rating" />
              </div>
              <p>{isProduct.reviews} отзыва</p>
            </div>
            <div onClick={() => alert("отправлено")} className={styles.share}>
              <div className={styles.shareImg}>
                <img src={shareIcon} alt="share image" />
              </div>
              <p>Поделиться</p>
            </div>
            <div
              onClick={() => addFavorites(isProduct)}
              className={styles.live}
            >
              <div className={styles.liveImg}>
                <img src={liveIcon} alt="share image" />
              </div>
              <p>В избраное</p>
            </div>
          </div>
          <div className={styles.mainInfo}>
            <div className={styles.images}>
              <div className={styles.otherImages}>
                {isProduct.images?.map((el, i) => (
                  <div
                    onClick={() => setMainImage(i)}
                    key={i}
                    className={styles.otherImage}
                  >
                    <img src={el} alt={isProduct.name} />
                  </div>
                ))}
              </div>
              <div className={styles.mainImage}>
                {isProduct.images && (
                  <img
                    src={isProduct.images[isMainImage]}
                    alt={isProduct.name}
                  />
                )}
                {isProduct.discount ? (
                  <button className={styles.discount}>
                    {isProduct.discount}
                  </button>
                ) : (
                  ""
                )}
              </div>
            </div>
            <div className={styles.menu}>
              <div className={styles.price}>
                {isProduct.discount ? (
                  <div className={styles.priceDis}>
                    <div>
                      <p className={styles.price2}>{isProduct.price} ₽</p>
                      <p>Обычная цена</p>
                    </div>
                    <div className={styles.priceCen}>
                      <p className={styles.priceText}>
                        {isProduct.price -
                          (isProduct.price *
                            Math.abs(parseFloat(isProduct.discount))) /
                            100}{" "}
                        ₽
                      </p>
                      <p>
                        С картой Северяночки <img src={infoIcon} alt="info" />
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className={styles.priceText}>{isProduct.price} ₽</p>
                )}
              </div>
              <div className={styles.buttonMenu}>
                <button onClick={() => addToCart(isProduct)} className={styles.buttonCart}>
                  <div className={styles.cartImg}>
                    <img src={cartIcon} alt="cart icon" />
                  </div>
                  <p>В корзину</p>
                </button>
                <div className={styles.bonus}>
                  <div className={styles.atomIcon}>
                    <img src={atomIcon} alt="atom icon" />
                  </div>
                  <p>
                    Вы получаете <span>10 бонусов</span>
                  </p>
                </div>
                <div className={styles.bell}>
                  <div className={styles.bellIcon}>
                    <img src={bellIcon} alt="bell icon" />
                  </div>
                  <p>Уведомить о снижении цены</p>
                </div>
              </div>
              <ul className={styles.parsInfo}>
                <li>
                  <p>Бренд</p>
                  <p>{isProduct.brand}</p>
                </li>
                <li>
                  <p>Страна производителя</p>
                  <p>{isProduct.country}</p>
                </li>
                <li>
                  <p>Упаковка</p>
                  <p>{isProduct.packaging}</p>
                </li>
              </ul>
            </div>
            <div className={styles.similar}>
              <p>Похожие</p>
              {isProducts &&
                isProducts.map((el, i) => (
                  <div
                    onClick={() => nav(`/product/${el.id}`)}
                    key={i}
                    className={styles.similarCard}
                  >
                    <div className={styles.similarCardImg}>
                      <img src={el.img} alt={el.name} />
                    </div>
                    <p>{el.price} ₽</p>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
      <TheyBuyProducts />
      <ProductPromotion />
    </div>
  );
};
