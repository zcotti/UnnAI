import { useState } from "react";
import styles from "./SpacesGridCards.module.scss";
import CreateSpaceModal from "../SpaceModal/SpaceModal";

type Space = {
  id: string;
  title: string;
  createdAt: string; // ISO
  membersCount: number;
};

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function SpacesGridPage() {
  const [spaces, setSpaces] = useState<Space[]>([
    {
      id: "1",
      title: "Алгебра",
      createdAt: "2025-10-21T10:00:00Z",
      membersCount: 5,
    },
    {
      id: "2",
      title: "Мат анализ",
      createdAt: "2025-10-21T10:00:00Z",
      membersCount: 5,
    },
    {
      id: "3",
      title: "Методы оптимизации",
      createdAt: "2025-10-21T10:00:00Z",
      membersCount: 5,
    },
  ]);

  const [isOpen, setIsOpen] = useState(false);

  async function createSpace(payload: { title: string }) {
    // TODO: заменить на реальный API вызов:
    // const res = await fetch("/api/spaces", { method: "POST", headers: {...}, body: JSON.stringify(payload) });
    // const created = await res.json();

    // Временная имитация:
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

        {spaces.map((s) => (
          <SpaceCard
            key={s.id}
            space={s}
            onClick={() => {
              // Тут: navigate(`/spaces/${s.id}`)
              console.log("open space", s.id);
            }}
          />
        ))}
      </div>

      <CreateSpaceModal
        open={isOpen}
        onClose={() => setIsOpen(false)}
        onCreate={async ({ title }) => {
          const created = await createSpace({ title });

          // оптимистично добавляем в начало (или в конец — как тебе нужно)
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
