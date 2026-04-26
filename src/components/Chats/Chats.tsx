import styles from "./Chats.module.scss";

export function Chats() {
  const navItems = [
    { id: 1, name: "вфыафыафывфывфывафы"},
    { id: 2, name: "Пространостранстваостранстваостранстваостранства"},
    { id: 3, name: "История"},
    { id: 4, name: "Избранное"},
    { id: 5, name: "Настройки"},
  ];

  return (
    <div className={styles.chats}>
      <p className={styles.chatsText}>Чаты</p>
      <div className={styles.chatLists}>
        {navItems.map((item) => (
          <a key={item.id} href="#" className={styles.navLink}>{item.name}</a>
        ))}
      </div>
    </div>
  );
}
