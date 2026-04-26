import SpacesGridPage from "../../components/SpacesGridCards/SpacesGridCards";
import styles from "./SpacesPage.module.scss";


export function SpacesPage() {
  return (
    <div>
      <h1 className={styles.title}>Пространства</h1>
      <SpacesGridPage />
    </div>
  );
}