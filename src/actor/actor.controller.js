import { ObjectId } from "mongodb";
import client from "../common/db.js";
import Actor from "./actor.js";

const actorCollection = client.db("cine-db").collection("actor");
const peliculaCollection = client.db("cine-db").collection("pelicula");

// POST /api/actor
export async function handleInsertActorRequest(req, res) {
  const { idPelicula, nombre, edad, estaRetirado, premios } = req.body;
  await peliculaCollection.findOne({ nombre: idPelicula })
    .then(async pelicula => {
      if (!pelicula) {
        return res.status(404).json({ msg: "Película no encontrada. Verifica el nombre de la película." });
      }
      const nuevo = Actor(pelicula._id.toString(), nombre, edad, estaRetirado, premios);
      await actorCollection.insertOne(nuevo)
        .then(() => res.status(201).json(nuevo))
        .catch(err => res.status(500).json({ error: err.message }));
    })
    .catch(err => res.status(500).json({ error: err.message }));
}

// GET /api/actores
export async function handleGetActoresRequest(req, res) {
  await actorCollection.find().toArray()
    .then(data => res.status(200).json(data))
    .catch(err => res.status(500).json({ error: err.message }));
}

// GET /api/actor/:id
export async function handleGetActorByIdRequest(req, res) {
  try {
    const id = new ObjectId(req.params.id);
    await actorCollection.findOne({ _id: id })
      .then(data =>
        data
          ? res.status(200).json(data)
          : res.status(404).json({ msg: "Actor no encontrado" })
      )
      .catch(err => res.status(500).json({ error: err.message }));
  } catch {
    res.status(400).json({ msg: "Id mal formado" });
  }
}

// GET /api/actor/:pelicula
export async function handleGetActoresByPeliculaIdRequest(req, res) {
  await actorCollection.find({ idPelicula: req.params.pelicula }).toArray()
    .then(data => res.status(200).json(data))
    .catch(err => res.status(500).json({ error: err.message }));
}