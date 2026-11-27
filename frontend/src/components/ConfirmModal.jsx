import React, { useState, useEffect } from "react";
import { TrashIcon } from "./Icons";
import "./ConfirmModal.css";

export default function ConfirmModal({
  isOpen,
  title = "Delete Study Note?",
  message = "Are you sure you want to delete this resource? This action cannot be undone.",
  confirmText = "Delete",
  cancelText = "Cancel",
  isDanger = true,
  isLoading = false,
  requireText = "",
  onConfirm,
  onCancel,
}) {
  const [typedValue, setTypedValue] = useState("");

  useEffect(() => {
    if (isOpen) {
      setTypedValue("");
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen || isLoading) return;
      if (e.key === "Escape") {
        onCancel();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isLoading, onCancel]);

  if (!isOpen) return null;

  const isConfirmed = !requireText || typedValue.trim() === requireText;

  const handleInputKeyDown = (e) => {
    if (e.key === "Enter" && isConfirmed && !isLoading) {
      e.preventDefault();
      onConfirm();
    }
  };

  return (
    <div className="confirm-modal-backdrop" onClick={onCancel}>
      <div
        className="confirm-modal-container"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className={`confirm-modal-icon-badge ${isDanger ? "is-danger" : ""}`}>
          <TrashIcon size={24} />
        </div>

        <h3 className="confirm-modal-title">{title}</h3>
        <p className="confirm-modal-message">{message}</p>

        {requireText && (
          <div className="confirm-modal-input-wrap">
            <label className="confirm-modal-input-label">
              Type <span className="confirm-code-badge">{requireText}</span> to confirm:
            </label>
            <input
              type="text"
              className="confirm-modal-input"
              value={typedValue}
              onChange={(e) => setTypedValue(e.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder={`Type '${requireText}'`}
              autoFocus
              disabled={isLoading}
            />
          </div>
        )}

        <div className="confirm-modal-actions">
          <button
            type="button"
            className="confirm-btn-cancel"
            onClick={onCancel}
            disabled={isLoading}
          >
            {cancelText}
          </button>
          <button
            type="button"
            className={`confirm-btn-action ${isDanger ? "danger" : "primary"}`}
            onClick={onConfirm}
            disabled={isLoading || !isConfirmed}
          >
            {isLoading ? "Deleting..." : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
