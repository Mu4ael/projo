import { Address } from "../components/HomePage/Address";
import { Banner } from "../components/HomePage/Banner";
import { NewProducts } from "../components/HomePage/NewProducts";
import { PopularProducts } from "../components/HomePage/PopularProducts";
import { ProductPromotion } from "../components/HomePage/ProductPromotion";
import { SpecialOffers } from "../components/HomePage/SpecialOffers";
import styles from "../styles/Home.module.scss";

export const HomePage = () => {
  return (
    <main>
      <Banner />
      <div className={styles.container}>
        <ProductPromotion />
        <NewProducts />
        <PopularProducts />
        <SpecialOffers />
        <Address />
      </div>
    </main>
  );
};
