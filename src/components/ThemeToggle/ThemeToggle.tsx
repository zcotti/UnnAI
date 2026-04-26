import { useTheme } from "../../hooks";
import styles from "./ThemeToggle.module.scss";

export function ThemeToggle() {
  const { isDarkTheme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      className={styles.themeToggle}
      onClick={toggleTheme}
      aria-label={isDarkTheme ? "Включить светлую тему" : "Включить темную тему"}
      title={isDarkTheme ? "Светлая тема" : "Темная тема"}
    >
      <span className={styles.icon}>{isDarkTheme ? "☾" : "☀"}</span>
    </button>
  );
}
