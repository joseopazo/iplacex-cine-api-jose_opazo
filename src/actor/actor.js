import { ObjectId } from "mongodb";

const Actor = (idPelicula, nombre, edad, estaRetirado, premios) => ({
  _id: new ObjectId(),
  idPelicula: String(idPelicula),
  nombre: String(nombre),
  edad: parseInt(edad),
  estaRetirado: Boolean(estaRetirado),
  premios: Array.isArray(premios) ? premios : []
});

export default Actor;
