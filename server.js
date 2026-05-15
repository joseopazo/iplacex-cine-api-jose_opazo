import express from "express";
import cors from "cors";
import client from "./src/common/db.js";
import peliculaRoutes from "./src/pelicula/routes.js";
import ActorRoutes from "./src/actor/routes.js";

const app = express();
const PORT = 3000;

// ── Middlewares ────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Ruta por defecto ───────────────────────────────────────
app.get("/", (req, res) => {
  res.send("Bienvenido al cine Iplacex");
});

// ── Rutas personalizadas con prefijo /api ──────────────────
app.use("/api", peliculaRoutes);
app.use("/api", ActorRoutes);

// ── Conectar a Atlas y levantar servidor ───────────────────
client.connect()
  .then(() => {
    console.log("✅ Conexión a MongoDB Atlas exitosa");
    app.listen(PORT, () => {
      console.log(`✅ Servidor Express corriendo en http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error("❌ Error al conectar con MongoDB Atlas:", err.message);
    process.exit(1);
  });
