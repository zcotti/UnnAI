import { useEffect, useState } from "react";
import styles from "./SpacesGridCards.module.scss";
import { CreateSpaceModal } from "../SpaceModal";
import { mockSpaces } from "../../mocks";
import type { Space } from "../../types";

const SPACES_STORAGE_KEY = "app.spaces";

function isSpace(value: unknown): value is Space {
  if (!value || typeof value !== "object") return false;

  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.title === "string" &&
    typeof candidate.createdAt === "string" &&
    typeof candidate.membersCount === "number"
  );
}

function loadSpaces() {
  const storedSpaces = localStorage.getItem(SPACES_STORAGE_KEY);
  if (!storedSpaces) return mockSpaces;

  try {
    const parsed = JSON.parse(storedSpaces);
    return Array.isArray(parsed) && parsed.every(isSpace) ? parsed : mockSpaces;
  } catch {
    return mockSpaces;
  }
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function SpacesGridPage() {
  const [spaces, setSpaces] = useState<Space[]>(loadSpaces);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(SPACES_STORAGE_KEY, JSON.stringify(spaces));
  }, [spaces]);

  async function createSpace(payload: { title: string }) {
    // TODO: заменить на реальный API-вызов.
    // const res = await fetch("/api/spaces", { method: "POST", headers: {...}, body: JSON.stringify(payload) });
    // const created = await res.json();

    await new Promise((r) => setTimeout(r, 250));
    const created: Space = {
      id: crypto.randomUUID(),
      title: payload.title.trim(),
      createdAt: new Date().toISOString(),
      membersCount: 1,
    };
    return created;
  }

  return (
    <div className={styles.page}>
      <div className={styles.grid}>
        <CreateSpaceCard onClick={() => setIsOpen(true)} />

        {spaces.map((space) => (
          <SpaceCard
            key={space.id}
            space={space}
            onClick={() => {
              // Тут можно добавить navigate(`/spaces/${space.id}`).
              console.log("open space", space.id);
            }}
          />
        ))}
      </div>

      <CreateSpaceModal
        open={isOpen}
        onClose={() => setIsOpen(false)}
        onCreate={async ({ title }) => {
          const created = await createSpace({ title });
          setSpaces((prev) => [...prev, created]);
          setIsOpen(false);
        }}
      />
    </div>
  );
}

function CreateSpaceCard({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${styles.card} ${styles.create}`}
    >
      <div className={styles.iconCircle}>
        <span className={styles.plus}>+</span>
      </div>

      <div className={styles.title}>Создать пространство</div>
    </button>
  );
}

function SpaceCard({ space, onClick }: { space: Space; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className={styles.card}>
      <div className={styles.iconCircle}>
        <span className={styles.plus}>+</span>
      </div>

      <div className={styles.title}>{space.title}</div>

      <div className={styles.meta}>
        {formatDate(space.createdAt)} • {space.membersCount} участн.
      </div>
    </button>
  );
}
