import React from "react";
import styles from "../styles/Footer.module.scss";

import logo from "../assets/icons/logo.svg";
import instagram from "../assets/images/instagram.svg";
import vk from "../assets/images/vk.svg";
import facebook from "../assets/images/facebook.svg";
import odnoklassniki from "../assets/images/odnoklassniki.svg";
import phone from "../assets/images/images.png";

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.left}>
        <a href="http://localhost:5173/"><img src={logo} alt="Северяночка" className={styles.logo} /></a>
        <nav className={styles.nav}>
          <a href="http://localhost:5173/aboutus">О компании</a>
          <a href="http://localhost:5173/contact">Контакты</a>
          <a href="http://localhost:5173/vacation">Вакансии</a>
          <a href="https://www.sport-express.ru/zozh/food/reviews/">Статьи</a>
          <a href="https://shailoo.gov.kg/ru/politika-konfidenc/">Политика обработки персональных данных</a>
        </nav>
      </div>

      <div className={styles.right}>
        <div className={styles.socials}>
          <a href="https://www.instagram.com/"><img src={instagram} alt="Instagram" /></a>
          <a href="https://vk.com/"><img src={vk} alt="VK" /></a>
          <a href="https://www.facebook.com/?locale=ru_RU"><img src={facebook} alt="Facebook" /></a>
          <a href="https://m.ok.ru/"><img src={odnoklassniki} alt="Odnoklassniki" /></a>
        </div>

        <div className={styles.phone}>
          <img src={phone} alt="Телефон" />
          <span>8 800 777 33 33</span>
        </div>

        <p className={styles.design}>Дизайн / <b>ZASOVSKIY</b></p>
      </div>
    </footer>
  );
};
