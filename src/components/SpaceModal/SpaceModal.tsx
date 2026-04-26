import { useEffect, useMemo, useState } from "react";
import styles from "./SpaceModal.module.scss";

export default function CreateSpaceModal({
  open,
  onClose,
  onCreate,
}: {
  open: boolean;
  onClose: () => void;
  onCreate: (data: { title: string }) => Promise<void>;
}) {
  const [title, setTitle] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const isValid = useMemo(() => title.trim().length >= 2, [title]);

  useEffect(() => {
    if (!open) return;
    setTitle("");
  }, [open]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (!open) return;
      if (e.key === "Escape") onClose();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className={styles.backdrop} onMouseDown={onClose}>
      <div className={styles.modal} onMouseDown={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <div className={styles.modalTitle}>Новое пространство</div>
          <button
            type="button"
            onClick={onClose}
            className={styles.iconBtn}
            aria-label="Закрыть"
          >
            ✕
          </button>
        </div>

        <form
          className={styles.form}
          onSubmit={async (e) => {
            e.preventDefault();
            if (!isValid || submitting) return;

            setSubmitting(true);
            try {
              await onCreate({ title });
            } finally {
              setSubmitting(false);
            }
          }}
        >
          <label className={styles.label}>
            Название
            <input
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Например: Алгебра"
              className={styles.input}
            />
          </label>

          <div className={styles.actions}>
            <button
              type="button"
              onClick={onClose}
              className={styles.secondaryBtn}
            >
              Отмена
            </button>
            <button
              type="submit"
              disabled={!isValid || submitting}
              className={styles.primaryBtn}
            >
              {submitting ? "Создаю..." : "Создать"}
            </button>
          </div>

          {!isValid && (
            <div className={styles.hint}>
              Минимум 2 символа в названии.
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
