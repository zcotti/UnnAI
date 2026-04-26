import { useEffect, useRef } from "react";
import { InputChat } from "../../components";
import type { ChatMessage } from "../../types";
import styles from "./NewChatPage.module.scss";

type NewChatPageProps = {
  messages: ChatMessage[];
  isAnswering: boolean;
  onSend: (message: string) => void;
};

export function NewChatPage({
  messages,
  isAnswering,
  onSend,
}: NewChatPageProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ block: "end" });
  }, [messages, isAnswering]);

  return (
    <div className={styles.newChatDiv}>
      <div className={styles.chatHeader}>
        <h1 className={styles.h1}>UNN AI CHAT</h1>
      </div>

      <div className={styles.messages}>
        {messages.length === 0 && (
          <div className={styles.emptyState}>
            Напишите вопрос, чтобы проверить сценарий ответа от unnAI.
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`${styles.messageRow} ${
              message.role === "user" ? styles.userRow : styles.assistantRow
            }`}
          >
            <div className={styles.messageBubble}>
              <span className={styles.messageAuthor}>
                {message.role === "user" ? "Вы" : "unnAI"}
              </span>
              <p>{message.text}</p>
            </div>
          </div>
        ))}

        {isAnswering && (
          <div className={`${styles.messageRow} ${styles.assistantRow}`}>
            <div className={styles.messageBubble}>
              <span className={styles.messageAuthor}>unnAI</span>
              <p>Думаю над ответом...</p>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <InputChat disabled={isAnswering} onSend={onSend} />
    </div>
  );
}
