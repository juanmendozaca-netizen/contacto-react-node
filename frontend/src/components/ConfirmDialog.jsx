import React from "react";

export default function ConfirmDialog({ contacto, onConfirm, onCancel }) {
  if (!contacto) return null;
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-box confirm-box" onClick={(e) => e.stopPropagation()}>
        <div className="confirm-icon">⚠️</div>
        <h3>¿Eliminar contacto?</h3>
        <p>
          Vas a eliminar a <strong>{contacto.nombre}</strong>. Esta acción no
          se puede deshacer.
        </p>
        <div className="form-actions">
          <button className="btn btn-ghost" onClick={onCancel}>Cancelar</button>
          <button className="btn btn-danger" onClick={onConfirm}>Sí, eliminar</button>
        </div>
      </div>
    </div>
  );
}
