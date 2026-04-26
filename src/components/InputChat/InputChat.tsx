import { useState, useRef, useEffect} from "react";
import type { KeyboardEvent, ChangeEvent } from "react";
import styles from "./InputChat.module.scss";

export function InputChat() {
  const [message, setMessage] = useState<string>("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = "auto";

    const scrollHeight = textarea.scrollHeight;
    const maxHeight = 200;
    const newHeight = Math.min(scrollHeight, maxHeight);

    textarea.style.height = `${newHeight}px`;

    if (scrollHeight > maxHeight) {
      textarea.style.overflowY = "auto";
      textarea.classList.add(styles.hasScroll);
    } else {
      textarea.style.overflowY = "hidden";
      textarea.classList.remove(styles.hasScroll);
    }
  }, [message]);

  const handleSend = () => {
    if (message.trim()) {
      console.log("Отправлено:", message);
      setMessage("");

      if (textareaRef.current) {
        textareaRef.current.style.height = "110px";
        textareaRef.current.classList.remove(styles.hasScroll);
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
  };

  return (
    <div className={styles.inputContainer}>
      <div className={styles.inputWrapper}>
        <textarea
          ref={textareaRef}
          value={message}
          placeholder="Введите вопрос..."
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          className={styles.inputField}
          rows={1}
        />
        <button
          onClick={handleSend}
          className={styles.sendButton}
          disabled={!message.trim()}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
