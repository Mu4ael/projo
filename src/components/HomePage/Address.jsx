import styles from "../../styles/HomePage/Address.module.scss";

export const Address = () => {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Наши магазины</h2>
      <div className={styles.list}>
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
  );
};
