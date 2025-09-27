import styles from "../../styles/HomePage/SpecialOffers.module.scss";
import image1 from "../../assets/images/Карта лояльности-10 1.png";
import image2 from "../../assets/images/73 1.png";

export const SpecialOffers = () => {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Специальные предложения</h2>
      <div className={styles.list}>
        <div className={`${styles.cart} ${styles.cart1}`}>
          <div className={`${styles.text} ${styles.text1}`}>
            <h4>Оформите карту «Северяночка»</h4>
            <p>И получайте бонусы при покупке в магазинах и на сайте</p>
          </div>
          <div className={styles.images}>
            <img src={image1} alt="image" />
          </div>
        </div>
        <div className={`${styles.cart} ${styles.cart2}`}>
          <div className={`${styles.text} ${styles.text2}`}>
            <h4>Покупайте акционные товары</h4>
            <p>И получайте вдвое больше бонусов</p>
          </div>
          <div className={styles.images}>
            <img src={image2} alt="image" />
          </div>
        </div>
      </div>
    </div>
  );
};
