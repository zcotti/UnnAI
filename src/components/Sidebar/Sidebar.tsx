import { Chats } from "../Chats/Chats";
import { NavBtn } from "../NavBtn/NavBtn";
import styles from "./Sidebar.module.scss";

export function Sidebar() {
  return (
    <div className={styles.navSideBar}>
      <img
        className={styles.logoUnn}
        src="./unn_logo.svg"
        alt="Логотип лобача"
      />
      <NavBtn />
      <Chats />
    </div>
  );
}
