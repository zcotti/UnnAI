import { useEffect, useMemo, useState } from "react";
import { sendChatMessage } from "../services";
import type { ChatMessage, ChatSession } from "../types";

const CHATS_STORAGE_KEY = "app.chats";

function createMessage(role: ChatMessage["role"], text: string): ChatMessage {
  return {
    id: crypto.randomUUID(),
    role,
    text,
    createdAt: new Date().toISOString(),
  };
}

function createChatTitle(message: string) {
  const normalizedMessage = message.trim().replace(/\s+/g, " ");
  return normalizedMessage.length > 34
    ? `${normalizedMessage.slice(0, 34)}...`
    : normalizedMessage;
}

function isChatSession(value: unknown): value is ChatSession {
  if (!value || typeof value !== "object") return false;

  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.title === "string" &&
    typeof candidate.createdAt === "string" &&
    typeof candidate.updatedAt === "string" &&
    Array.isArray(candidate.messages)
  );
}

function loadChats() {
  const storedChats = localStorage.getItem(CHATS_STORAGE_KEY);
  if (!storedChats) return [];

  try {
    const parsed = JSON.parse(storedChats);
    return Array.isArray(parsed) && parsed.every(isChatSession) ? parsed : [];
  } catch {
    return [];
  }
}

export function useChats() {
  const [chats, setChats] = useState<ChatSession[]>(loadChats);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [isAnswering, setIsAnswering] = useState(false);

  const activeChat = useMemo(
    () => chats.find((chat) => chat.id === activeChatId) ?? null,
    [activeChatId, chats],
  );

  useEffect(() => {
    localStorage.setItem(CHATS_STORAGE_KEY, JSON.stringify(chats));
  }, [chats]);

  function createNewChat() {
    setActiveChatId(null);
  }

  async function sendMessage(message: string) {
    const now = new Date().toISOString();
    const userMessage = createMessage("user", message);
    const chatId = activeChatId ?? crypto.randomUUID();

    if (!activeChatId) {
      const nextChat: ChatSession = {
        id: chatId,
        title: createChatTitle(message),
        createdAt: now,
        updatedAt: now,
        messages: [userMessage],
      };

      setChats((prev) => [nextChat, ...prev]);
      setActiveChatId(chatId);
    } else {
      setChats((prev) =>
        prev.map((chat) =>
          chat.id === activeChatId
            ? {
                ...chat,
                updatedAt: now,
                messages: [...chat.messages, userMessage],
              }
            : chat,
        ),
      );
    }

    setIsAnswering(true);

    try {
      const answer = await sendChatMessage(message);
      const assistantMessage = createMessage("assistant", answer);

      setChats((prev) =>
        prev.map((chat) =>
          chat.id === chatId
            ? {
                ...chat,
                updatedAt: new Date().toISOString(),
                messages: [...chat.messages, assistantMessage],
              }
            : chat,
        ),
      );
    } finally {
      setIsAnswering(false);
    }
  }

  return {
    activeChat,
    activeChatId,
    chats,
    createNewChat,
    isAnswering,
    selectChat: setActiveChatId,
    sendMessage,
  };
}
