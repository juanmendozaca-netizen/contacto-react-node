import React, { useState, useEffect } from "react";

const EMPTY = { nombre: "", telefono: "", correo: "", notas: "" };

export default function ContactForm({ contacto, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(contacto ? { nombre: contacto.nombre, telefono: contacto.telefono, correo: contacto.correo, notas: contacto.notas } : EMPTY);
    setErrors({});
  }, [contacto]);

  const validate = () => {
    const e = {};
    if (!form.nombre.trim()) e.nombre = "El nombre es obligatorio";
    if (form.correo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo)) e.correo = "Correo inválido";
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    onSubmit(form);
  };

  const isEdit = !!contacto;

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEdit ? "✏️ Editar Contacto" : "➕ Nuevo Contacto"}</h2>
          <button className="btn-icon" onClick={onCancel} aria-label="Cerrar">✕</button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <Field label="Nombre *" error={errors.nombre}>
              <input name="nombre" value={form.nombre} onChange={handleChange} placeholder="Ej. María García" autoFocus />
            </Field>
            <Field label="Teléfono" error={errors.telefono}>
              <input name="telefono" value={form.telefono} onChange={handleChange} placeholder="Ej. +51 999 888 777" type="tel" />
            </Field>
            <Field label="Correo electrónico" error={errors.correo} className="span-2">
              <input name="correo" value={form.correo} onChange={handleChange} placeholder="Ej. maria@email.com" type="email" />
            </Field>
            <Field label="Notas / Descripción" className="span-2">
              <textarea name="notas" value={form.notas} onChange={handleChange} placeholder="Información adicional..." rows={3} />
            </Field>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancelar</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Guardando…" : isEdit ? "Guardar cambios" : "Crear contacto"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({ label, error, className = "", children }) {
  return (
    <div className={`field ${className} ${error ? "has-error" : ""}`}>
      <label>{label}</label>
      {children}
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}
