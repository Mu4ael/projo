import { Link, useLocation } from "react-router";
import styles from "../styles/Breadcrumbs.module.scss";
import arrowIcon from "../assets/icons/shape.svg";

export const Breadcrumbs = () => {
  const { pathname } = useLocation();

  const dataPath = {
    "/aboutus": "О компании",
    "/contact": "Контакты",
    "/faivorite": "Избраное",
    "/trash": "Корзина",
    "/vacation": "Вакансии",
  };

  if (!dataPath[pathname]) {
    return;
  }

  return (
    <div className={styles.container}>
      <Link to="/">Главная</Link>
      <div className={styles.image}>
        <img src={arrowIcon} alt="arrow icon" />
      </div>
      <span>{dataPath[pathname]}</span>
    </div>
  );
};
