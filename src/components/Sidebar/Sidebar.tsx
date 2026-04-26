import type { ChatSession } from "../../types";
import { Chats } from "../Chats";
import { NavBtn } from "../NavBtn";
import styles from "./Sidebar.module.scss";

type SidebarProps = {
  chats: ChatSession[];
  activeChatId: string | null;
  onNewChat: () => void;
  onSelectChat: (chatId: string) => void;
};

export function Sidebar({
  chats,
  activeChatId,
  onNewChat,
  onSelectChat,
}: SidebarProps) {
  return (
    <div className={styles.navSideBar}>
      <img
        className={styles.logoUnn}
        src="./unn_logo.svg"
        alt="Логотип ННГУ"
      />
      <NavBtn onNewChat={onNewChat} />
      <Chats
        chats={chats}
        activeChatId={activeChatId}
        onSelectChat={onSelectChat}
      />
    </div>
  );
}
