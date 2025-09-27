import styles from "../styles/Header.module.scss";
import logoHeader from "../assets/icons/Group (1).svg";
import mainMenu1 from '../assets/icons/MainMenu (1).svg';
import mainMenu2 from '../assets/icons/MainMenu (2).svg';
import { Link } from "react-router";
import { useEffect, useState } from "react";

const url = "http://localhost:3000/products";


export const Header = () => {
    const [isVal, setVal] = useState("")
    const [products, setProducts] = useState([])

    useEffect(() => {
        const fetchProducts = async () => {
            const res = await fetch(url);
            const data = await res.json();
            const items = await data.filter((el) => el.name.toLowerCase().includes(isVal.toLowerCase()))
            setProducts(items);
        };
        fetchProducts();
    }, [isVal])

    return (
        <header className={styles.header}>
            <div className={logoHeader}>
                <Link to="/">
                    <img src={logoHeader} alt="" />
                    <span>СЕВЕРЯНОЧКА</span>
                </Link>
            </div>

            <div className={styles.input}>
                <input value={isVal} onChange={(e) => setVal(e.target.value)} placeholder="Найти товар" type="text" />
                {isVal.length > 0 ? (
                    <div className={styles.list}>
                        {
                            isVal.length > 0 ? products.map((el, i) => (
                                <Link  onClick={() => setVal("")} to={`/product/${el.id}`} key={i}>{el.name}</Link>
                            )
                            ) : null
                        }
                    </div>
                ) : null}

            </div>

            <div>
                <a href="http://localhost:5173/faivorite"><img src={mainMenu1} alt="" /></a>
                <a href="http://localhost:5173/trash"><img src={mainMenu2} alt="" /></a>
            </div>
        </header>
    )
}   