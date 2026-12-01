"use client";

import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

export default function ModalDialog({ title, closeLabel = "창 닫기", wide = false, onClose, children }: {
  title: string;
  closeLabel?: string;
  wide?: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (typeof document === "undefined") return null;
  return createPortal(
    <dialog
      ref={dialogRef}
      className={`app-dialog${wide ? " dialog-wide" : ""}`}
      aria-labelledby={titleId}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose();
      }}
    >
      <div className="dialog-frame">
        <header className="dialog-heading">
          <h2 id={titleId}>{title}</h2>
          <button type="button" className="toolbar-button dialog-close" aria-label={closeLabel} onClick={onClose}>
            <X size={16} aria-hidden="true" />닫기
          </button>
        </header>
        <div className="dialog-content">{children}</div>
        <footer className="dialog-footer"><button type="button" className="toolbar-button" onClick={onClose}>닫기</button></footer>
      </div>
    </dialog>, document.body
  );
}
