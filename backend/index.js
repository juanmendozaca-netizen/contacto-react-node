const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = process.env.PORT || 3001;
const DB_FILE = path.join(__dirname, "contactos.json");

// ─── Middleware ────────────────────────────────────────────────────────────────
app.use(
  cors({
    origin: "*", // En producción, reemplaza con el dominio de tu frontend
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"],
  })
);
app.use(express.json());

// ─── Helpers de persistencia JSON ─────────────────────────────────────────────
function leerContactos() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify([], null, 2), "utf-8");
  }
  const data = fs.readFileSync(DB_FILE, "utf-8");
  return JSON.parse(data);
}

function guardarContactos(contactos) {
  fs.writeFileSync(DB_FILE, JSON.stringify(contactos, null, 2), "utf-8");
}

// ─── Rutas CRUD ────────────────────────────────────────────────────────────────

// GET /api/contactos → Obtener todos los contactos
app.get("/api/contactos", (req, res) => {
  try {
    const contactos = leerContactos();
    res.json(contactos);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al leer los contactos", error: error.message });
  }
});

// GET /api/contactos/:id → Obtener un contacto por ID
app.get("/api/contactos/:id", (req, res) => {
  try {
    const contactos = leerContactos();
    const contacto = contactos.find((c) => c.id === req.params.id);
    if (!contacto) {
      return res.status(404).json({ mensaje: "Contacto no encontrado" });
    }
    res.json(contacto);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al buscar el contacto", error: error.message });
  }
});

// POST /api/contactos → Crear un nuevo contacto
app.post("/api/contactos", (req, res) => {
  try {
    const { nombre, telefono, correo, notas } = req.body;

    if (!nombre || nombre.trim() === "") {
      return res.status(400).json({ mensaje: "El campo 'nombre' es obligatorio" });
    }

    const nuevoContacto = {
      id: uuidv4(),
      nombre: nombre.trim(),
      telefono: telefono?.trim() || "",
      correo: correo?.trim() || "",
      notas: notas?.trim() || "",
      creadoEn: new Date().toISOString(),
    };

    const contactos = leerContactos();
    contactos.push(nuevoContacto);
    guardarContactos(contactos);

    res.status(201).json(nuevoContacto);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al crear el contacto", error: error.message });
  }
});

// PUT /api/contactos/:id → Actualizar un contacto existente
app.put("/api/contactos/:id", (req, res) => {
  try {
    const contactos = leerContactos();
    const index = contactos.findIndex((c) => c.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ mensaje: "Contacto no encontrado" });
    }

    const { nombre, telefono, correo, notas } = req.body;

    if (!nombre || nombre.trim() === "") {
      return res.status(400).json({ mensaje: "El campo 'nombre' es obligatorio" });
    }

    contactos[index] = {
      ...contactos[index],
      nombre: nombre.trim(),
      telefono: telefono?.trim() || "",
      correo: correo?.trim() || "",
      notas: notas?.trim() || "",
      actualizadoEn: new Date().toISOString(),
    };

    guardarContactos(contactos);
    res.json(contactos[index]);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al actualizar el contacto", error: error.message });
  }
});

// DELETE /api/contactos/:id → Eliminar un contacto
app.delete("/api/contactos/:id", (req, res) => {
  try {
    const contactos = leerContactos();
    const index = contactos.findIndex((c) => c.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ mensaje: "Contacto no encontrado" });
    }

    const eliminado = contactos.splice(index, 1)[0];
    guardarContactos(contactos);

    res.json({ mensaje: "Contacto eliminado correctamente", contacto: eliminado });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al eliminar el contacto", error: error.message });
  }
});

// ─── Health check ──────────────────────────────────────────────────────────────
app.get("/health", (req, res) => {
  res.json({ estado: "OK", timestamp: new Date().toISOString() });
});

// ─── Inicio del servidor ───────────────────────────────────────────────────────
app.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ Servidor corriendo en http://0.0.0.0:${PORT}`);
  console.log(`📁 Base de datos JSON: ${DB_FILE}`);
});
