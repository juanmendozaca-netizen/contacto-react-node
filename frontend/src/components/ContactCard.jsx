import React from "react";

function iniciales(nombre) {
  return nombre
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("");
}

const PALETTE = [
  "#4fffb0","#3de0ff","#ff7eb6","#ffb347","#a78bfa","#34d399","#fb923c",
];

function colorFor(id) {
  let hash = 0;
  for (let i = 0; i < (id || "").length; i++) hash = id.charCodeAt(i) + ((hash << 5) - hash);
  return PALETTE[Math.abs(hash) % PALETTE.length];
}

export default function ContactCard({ contacto, onEdit, onDelete }) {
  const color = colorFor(contacto.id);
  const ini   = iniciales(contacto.nombre);

  return (
    <div className="card">
      <div className="card-avatar" style={{ "--c": color }}>
        {ini}
      </div>

      <div className="card-body">
        <p className="card-name">{contacto.nombre}</p>

        {contacto.telefono && (
          <a className="card-detail" href={`tel:${contacto.telefono}`}>
            <span className="icon">📞</span>{contacto.telefono}
          </a>
        )}
        {contacto.correo && (
          <a className="card-detail" href={`mailto:${contacto.correo}`}>
            <span className="icon">✉️</span>{contacto.correo}
          </a>
        )}
        {contacto.notas && (
          <p className="card-notes">{contacto.notas}</p>
        )}
      </div>

      <div className="card-actions">
        <button className="btn-icon edit"   onClick={() => onEdit(contacto)}   title="Editar">✏️</button>
        <button className="btn-icon danger" onClick={() => onDelete(contacto)} title="Eliminar">🗑️</button>
      </div>
    </div>
  );
}
