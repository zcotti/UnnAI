import { InputChat } from "../../components/InputChat/InputChat";
import styles from "./NewChatPage.module.scss";

export function NewChatPage() {
  return (
    <div className={styles.newChatDiv}>
      <h1 className={styles.h1}>UNN AI CHAT</h1>
      <InputChat/>
    </div>
  );
}
