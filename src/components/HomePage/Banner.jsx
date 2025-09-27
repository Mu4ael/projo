import styles from "../../styles/HomePage/Banner.module.scss";
import bannerImage from "../../assets/images/banner.png";

export const Banner = () => {
  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <div className={styles.image}>
          <img src={bannerImage} alt="foot" />
        </div>
        <h1 className={styles.title}>Доставка бесплатно от 1000 ₽</h1>
      </div>
    </div>
  );
};
