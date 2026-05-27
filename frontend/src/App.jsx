import React, { useState, useEffect, useCallback } from "react";
import { contactosService } from "./api";
import ContactCard   from "./components/ContactCard";
import ContactForm   from "./components/ContactForm";
import ConfirmDialog from "./components/ConfirmDialog";
import "./App.css";

export default function App() {
  const [contactos,      setContactos]      = useState([]);
  const [busqueda,       setBusqueda]       = useState("");
  const [showForm,       setShowForm]       = useState(false);
  const [editando,       setEditando]       = useState(null);  // null = nuevo
  const [confirmDelete,  setConfirmDelete]  = useState(null);  // contacto a eliminar
  const [loading,        setLoading]        = useState(false);
  const [error,          setError]          = useState("");
  const [toast,          setToast]          = useState("");

  // ── Cargar contactos ───────────────────────────────────────────────
  const cargar = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await contactosService.getAll();
      setContactos(data);
      setError("");
    } catch (err) {
      setError("No se pudo conectar con el servidor. ¿Está corriendo el backend?");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { cargar(); }, [cargar]);

  // ── Toast helper ───────────────────────────────────────────────────
  const mostrarToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  // ── CRUD handlers ──────────────────────────────────────────────────
  const handleSubmit = async (form) => {
    try {
      setLoading(true);
      if (editando) {
        await contactosService.update(editando.id, form);
        mostrarToast("✅ Contacto actualizado");
      } else {
        await contactosService.create(form);
        mostrarToast("✅ Contacto creado");
      }
      setShowForm(false);
      setEditando(null);
      cargar();
    } catch (err) {
      mostrarToast("❌ Error al guardar el contacto");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (contacto) => {
    setEditando(contacto);
    setShowForm(true);
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    try {
      setLoading(true);
      await contactosService.delete(confirmDelete.id);
      mostrarToast("🗑️ Contacto eliminado");
      setConfirmDelete(null);
      cargar();
    } catch {
      mostrarToast("❌ Error al eliminar");
    } finally {
      setLoading(false);
    }
  };

  const handleNuevo = () => {
    setEditando(null);
    setShowForm(true);
  };

  // ── Filtrado ───────────────────────────────────────────────────────
  const filtrados = contactos.filter((c) => {
    const q = busqueda.toLowerCase();
    return (
      c.nombre.toLowerCase().includes(q) ||
      c.correo.toLowerCase().includes(q) ||
      c.telefono.toLowerCase().includes(q)
    );
  });

  // ── Render ─────────────────────────────────────────────────────────
  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="brand">
            <span className="brand-icon">◈</span>
            <span className="brand-name">Contactos</span>
          </div>
          <button className="btn btn-primary" onClick={handleNuevo}>
            + Nuevo contacto
          </button>
        </div>
      </header>

      {/* Search bar */}
      <div className="search-bar">
        <div className="search-inner">
          <span className="search-icon">🔍</span>
          <input
            type="search"
            placeholder="Buscar por nombre, correo o teléfono…"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
          {busqueda && (
            <button className="btn-icon" onClick={() => setBusqueda("")}>✕</button>
          )}
        </div>
      </div>

      {/* Main content */}
      <main className="main">
        {error && (
          <div className="banner banner-error">
            <span>⚠️</span> {error}
            <button className="btn btn-ghost btn-sm" onClick={cargar}>Reintentar</button>
          </div>
        )}

        {!error && loading && contactos.length === 0 && (
          <div className="state-empty">
            <div className="spinner" />
            <p>Cargando contactos…</p>
          </div>
        )}

        {!loading && !error && contactos.length === 0 && (
          <div className="state-empty">
            <div className="empty-icon">👤</div>
            <h3>Sin contactos aún</h3>
            <p>Agrega tu primer contacto usando el botón de arriba.</p>
          </div>
        )}

        {!error && filtrados.length === 0 && busqueda && contactos.length > 0 && (
          <div className="state-empty">
            <div className="empty-icon">🔍</div>
            <h3>Sin resultados</h3>
            <p>No se encontraron contactos para "<strong>{busqueda}</strong>"</p>
          </div>
        )}

        {filtrados.length > 0 && (
          <>
            <p className="count-label">
              {filtrados.length} {filtrados.length === 1 ? "contacto" : "contactos"}
              {busqueda && ` encontrado${filtrados.length !== 1 ? "s" : ""}`}
            </p>
            <div className="grid">
              {filtrados.map((c) => (
                <ContactCard
                  key={c.id}
                  contacto={c}
                  onEdit={handleEdit}
                  onDelete={setConfirmDelete}
                />
              ))}
            </div>
          </>
        )}
      </main>

      {/* Modals */}
      {showForm && (
        <ContactForm
          contacto={editando}
          onSubmit={handleSubmit}
          onCancel={() => { setShowForm(false); setEditando(null); }}
          loading={loading}
        />
      )}

      <ConfirmDialog
        contacto={confirmDelete}
        onConfirm={handleDelete}
        onCancel={() => setConfirmDelete(null)}
      />

      {/* Toast */}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
