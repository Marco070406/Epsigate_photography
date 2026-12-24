"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

interface Question {
  text: string;
  answer: (confirmed: boolean) => void;
}

/** Replaces the browser's confirm(): `await confirm("…")`, with `dialog` rendered in the page. */
export function useConfirm(): { confirm: (text: string) => Promise<boolean>; dialog: ReactNode } {
  const [question, setQuestion] = useState<Question | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (question) dialogRef.current?.showModal();
  }, [question]);

  const confirm = useCallback(
    (text: string) => new Promise<boolean>((answer) => setQuestion({ text, answer })),
    []
  );

  const reply = (confirmed: boolean) => {
    question?.answer(confirmed);
    setQuestion(null);
  };

  const dialog = question && (
    <dialog
      ref={dialogRef}
      className="confirm-dialog"
      aria-labelledby="confirm-text"
      onCancel={(e) => {
        e.preventDefault();
        reply(false);
      }}
    >
      <p id="confirm-text">{question.text}</p>
      <div className="confirm-actions">
        <button type="button" className="btn btn-outline" autoFocus onClick={() => reply(false)}>
          Annuler
        </button>
        <button type="button" className="btn btn-primary" onClick={() => reply(true)}>
          Supprimer
        </button>
      </div>
    </dialog>
  );

  return { confirm, dialog };
}
