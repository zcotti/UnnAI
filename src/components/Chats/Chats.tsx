import { useNavigate } from "react-router-dom";
import type { ChatSession } from "../../types";
import styles from "./Chats.module.scss";

type ChatsProps = {
  chats: ChatSession[];
  activeChatId: string | null;
  onSelectChat: (chatId: string) => void;
};

export function Chats({ chats, activeChatId, onSelectChat }: ChatsProps) {
  const navigate = useNavigate();

  return (
    <div className={styles.chats}>
      <p className={styles.chatsText}>Чаты</p>
      <div className={styles.chatLists}>
        {chats.length === 0 && (
          <span className={styles.emptyChats}>Пока нет чатов</span>
        )}

        {chats.map((chat) => (
          <button
            key={chat.id}
            type="button"
            className={`${styles.navLink} ${
              chat.id === activeChatId ? styles.active : ""
            }`}
            onClick={() => {
              onSelectChat(chat.id);
              navigate("/new-chat");
            }}
          >
            {chat.title}
          </button>
        ))}
      </div>
    </div>
  );
}
