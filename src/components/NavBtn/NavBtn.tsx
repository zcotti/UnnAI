import { NavLink } from "react-router-dom";
import styles from "./NavBtn.module.scss";

type NavBtnProps = {
  onNewChat: () => void;
};

export function NavBtn({ onNewChat }: NavBtnProps) {
  return (
    <nav className={styles.nav}>
      <NavLink
        to="/new-chat"
        onClick={onNewChat}
        className={({ isActive }) =>
          `${styles.navLink} ${isActive ? styles.active : ""}`
        }
      >
        <img className={styles.navIcon} src="./Vector.svg" alt="" />
        <span>
          Новый чат
        </span>
      </NavLink>

      <NavLink
        to="/spaces"
        className={({ isActive }) =>
          `${styles.navLink} ${isActive ? styles.active : ""}`
        }
      >
        <img className={styles.navIcon} src="./space.svg" alt="" />
        <span>
          Пространства
        </span>
      </NavLink>
    </nav>
  );
}
