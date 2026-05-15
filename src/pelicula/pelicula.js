import { ObjectId } from "mongodb";

const Pelicula = (nombre, generos, anioEstreno) => ({
  _id: new ObjectId(),
  nombre: String(nombre),
  géneros: Array.isArray(generos) ? generos : [],
  anioEstreno: parseInt(anioEstreno)
});

export default Pelicula;