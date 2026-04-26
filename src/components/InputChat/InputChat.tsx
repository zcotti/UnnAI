import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, KeyboardEvent } from "react";
import styles from "./InputChat.module.scss";

type InputChatProps = {
  disabled?: boolean;
  onSend: (message: string) => void;
};

const TEXTAREA_MIN_HEIGHT = 62;
const TEXTAREA_MAX_HEIGHT = 178;

export function InputChat({ disabled = false, onSend }: InputChatProps) {
  const [message, setMessage] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = "auto";

    const scrollHeight = textarea.scrollHeight;
    const newHeight = Math.max(
      TEXTAREA_MIN_HEIGHT,
      Math.min(scrollHeight, TEXTAREA_MAX_HEIGHT),
    );

    textarea.style.height = `${newHeight}px`;

    if (scrollHeight > TEXTAREA_MAX_HEIGHT) {
      textarea.style.overflowY = "auto";
      textarea.classList.add(styles.hasScroll);
    } else {
      textarea.style.overflowY = "hidden";
      textarea.classList.remove(styles.hasScroll);
    }
  }, [message]);

  const handleSend = () => {
    const trimmedMessage = message.trim();

    if (trimmedMessage && !disabled) {
      onSend(trimmedMessage);
      setMessage("");

      if (textareaRef.current) {
        textareaRef.current.style.height = `${TEXTAREA_MIN_HEIGHT}px`;
        textareaRef.current.style.overflowY = "hidden";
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
          disabled={disabled}
          rows={1}
        />
        <button
          type="button"
          onClick={handleSend}
          className={styles.sendButton}
          disabled={!message.trim() || disabled}
          aria-label="Отправить сообщение"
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
