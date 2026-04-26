import styles from "./NavBtn.module.scss";
import { NavLink } from "react-router-dom";

export function NavBtn() {
  return (
    <nav className={styles.nav}>
      <div className={styles.link}>
        <img className={styles.navIcon} src="./Vector.svg" alt="Новый чат" />
        <NavLink
          to="/new-chat"
          className={({ isActive }) =>
            `${styles.navLink} ${isActive ? styles.active : ""}`
          }
        >
          Новый чат
        </NavLink>
      </div>
      <div className={styles.link}>
        <img className={styles.navIcon} src="./space.svg" alt="Новый чат" />
        <NavLink
          to="/spaces"
          className={({ isActive }) =>
            `${styles.navLink} ${isActive ? styles.active : ""}`
          }
        >
          Пространства
        </NavLink>
      </div>
    </nav>
  );
}
