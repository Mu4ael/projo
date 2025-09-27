import { useOutletContext } from "react-router";
import styles from "../styles/Faivorite.module.scss";
import x from "../assets/icons/x.svg";
import { ProductCart } from "../components/ProductCart";
import { useState } from "react";
import arrow from "../assets/icons/shape.svg";

export const FaivoritePage = () => {
  const { isFavorites, clearFavorites } = useOutletContext();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = isFavorites.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(isFavorites.length / itemsPerPage);

  const goToNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const goToPrev = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };
  return (
    <div className={styles.container}>
      <h1>Избраное</h1>
      <div className={styles.wrapper}>
        <button onClick={clearFavorites} className={styles.buttonX}>
          <p>Очистить</p>
          <div>
            <img src={x} alt="x" />
          </div>
        </button>
        {currentItems.length > 0 ? (
          <div className={styles.list}>
            {currentItems.map((el) => (
              <ProductCart key={el.id} product={el} />
            ))}
          </div>
        ) : (
          <h2>Нет любимых продуктов</h2>
        )}
        <div className={styles.pagination}>
          <button
            className={styles.but}
            onClick={goToPrev}
            disabled={currentPage === 1}
          >
            <img
              style={{ transform: "rotate(180deg)" }}
              src={arrow}
              alt="arrow left"
            />
          </button>
          {totalPages ? (
            Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index}
                className={currentPage === index + 1 ? styles.activePage : ""}
                onClick={() => setCurrentPage(index + 1)}
              >
                {index + 1}
              </button>
            ))
          ) : (
            <button className={styles.activePage}>1</button>
          )}
          <button
            className={styles.but}
            onClick={goToNext}
            disabled={currentPage === totalPages}
          >
            <img src={arrow} alt="arrow right" />
          </button>
        </div>
      </div>
    </div>
  );
};
