import styles from "../styles/Contact.module.scss";

import shop1Img from "../assets/images/market.svg";
import img1 from "../assets/images/images (3).png";
import img2 from "../assets/images/87ee7eb3b7ffc12b7dcf7719365d230c.jpg";
import img3 from "../assets/images/Без названия (2).png";
import shop2Img from "../assets/images/market (1).svg";
import shop3Img from "../assets/images/market (2).svg";
import shop4Img from "../assets/images/market (3).svg";


export const ContactPage = () => {
    return (
        <div className={styles.container}>

            <div className={styles.glavBlock}>
                <h1 className={styles.title}>Контакты</h1>
                <div className={styles.topInfo}>

                    <div className={styles.glav}>
                        <div>

                            <img src={img1} alt="" />
                            <p>Бухгалтерия, склад</p>
                        </div>
                        <a href="#">+7 82140 92619</a>
                    </div>

                    <div className={styles.glav}>
                        <div>

                            <img src={img2} alt="" />
                            <p>Вопросы по системе лояльности</p>
                        </div>
                        <a href="#">+7 908 716 33 97</a>
                    </div>
                </div>
            </div>

            <div className={styles.neGlav}>
                <h3>Наши магазины</h3>

                <div className={styles.fourCard}>
                    <div className={styles.block1}>
                        <img className={styles.shop1Img} src={shop1Img} alt="" />  <br />
                        <img className={styles.img1} src={img1} alt="" /> <p>ул. Дорожная 10</p>
                        <img className={styles.img3} src={img3} alt="" /> <a href="#">+7 904 271 35 90</a>
                    </div>

                    <div className={styles.block2}>
                        <img className={styles.shop2Img} src={shop2Img} alt="" /> <br />
                        <img className={styles.img1} src={img1} alt="" /> <p>ул. Советская 87</p>
                        <img className={styles.img3} src={img3} alt="" /> <a href="#">+7 82140 91330</a>
                    </div>


                    <div className={styles.block3}>
                        <img className={styles.shop3Img} src={shop3Img} alt="" />  <br />
                        <img className={styles.img1} src={img1} alt="" /> <p>ул. Заводская 16</p>
                        <img className={styles.img3} src={img3} alt="" /> <a href="#">+7 82140 91101</a>
                    </div>

                    <div className={styles.block4}>
                        <img className={styles.shop4Img} src={shop4Img} alt="" />  <br />
                        <img className={styles.img1} src={img1} alt="" /> <p>ул. Рабочая 1</p>
                        <img className={styles.img3} src={img3} alt="" /> <a href="#">+7 82140 91330</a>
                    </div>
                </div>

                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1463.3922717236378!2d73.8446329741481!3d42.81403887476543!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x389f39bf3efa4467%3A0x7896b6c0efe474ff!2zUHJvZmkgTWVkICjQn9GA0L7RhNC40LzQtdC0KSDQsy7QmtCw0YDQsC3QkdCw0LvRgtCw!5e0!3m2!1sru!2skg!4v1758212922211!5m2!1sru!2skg"
                    width="100%"
                    height="354"
                    style={{ border: "0" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>

            </div>
        </div>
    )
}