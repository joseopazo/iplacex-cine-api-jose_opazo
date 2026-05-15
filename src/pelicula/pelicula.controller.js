import { ObjectId } from "mongodb";
import client from "../common/db.js";
import Pelicula from "./pelicula.js";

const peliculaCollection = client.db("cine-db").collection("pelicula");

// POST /api/pelicula
export async function handleInsertPeliculaRequest(req, res) {
  const { nombre, generos, anioEstreno } = req.body;
  const nueva = Pelicula(nombre, generos, anioEstreno);
  await peliculaCollection.insertOne(nueva)
    .then(() => res.status(201).json(nueva))
    .catch(err => res.status(500).json({ error: err.message }));
}

// GET /api/peliculas
export async function handleGetPeliculasRequest(req, res) {
  await peliculaCollection.find().toArray()
    .then(data => res.status(200).json(data))
    .catch(err => res.status(500).json({ error: err.message }));
}

// GET /api/pelicula/:id
export async function handleGetPeliculaByIdRequest(req, res) {
  try {
    const id = new ObjectId(req.params.id);
    await peliculaCollection.findOne({ _id: id })
      .then(data =>
        data
          ? res.status(200).json(data)
          : res.status(404).json({ msg: "Película no encontrada" })
      )
      .catch(err => res.status(500).json({ error: err.message }));
  } catch {
    res.status(400).json({ msg: "Id mal formado" });
  }
}

// PUT /api/pelicula/:id
export async function handleUpdatePeliculaByIdRequest(req, res) {
  try {
    const id = new ObjectId(req.params.id);
    await peliculaCollection.updateOne({ _id: id }, { $set: req.body })
      .then(result =>
        result.matchedCount === 0
          ? res.status(404).json({ msg: "Película no encontrada" })
          : res.status(200).json(result)
      )
      .catch(err => res.status(500).json({ error: err.message }));
  } catch {
    res.status(400).json({ msg: "Id mal formado" });
  }
}

// DELETE /api/pelicula/:id
export async function handleDeletePeliculaByIdRequest(req, res) {
  try {
    const id = new ObjectId(req.params.id);
    await peliculaCollection.deleteOne({ _id: id })
      .then(result =>
        result.deletedCount === 0
          ? res.status(404).json({ msg: "Película no encontrada" })
          : res.status(200).json(result)
      )
      .catch(err => res.status(500).json({ error: err.message }));
  } catch {
    res.status(400).json({ msg: "Id mal formado" });
  }
}
