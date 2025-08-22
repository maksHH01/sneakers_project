import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const navList = [
  { title: "Main", path: "/" },
  { title: "Cart", path: "/cart" },
  { title: "Contacts", path: "/contacts" },
];

function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Сникер - магазин</h1>
      <nav>
        {navList.map((element) => (
          <NavLink
            key={element.path}
            to={element.path}
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            {element.title}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

export default Header;
