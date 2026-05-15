import { MongoClient } from "mongodb";
import dns from "dns";

// Forzar uso de DNS de Google directamente desde Node
dns.setServers(["8.8.8.8", "8.8.4.4"]);
dns.setDefaultResultOrder("ipv4first");

const uri = "mongodb+srv://joseopazo86_db_user:KuTEvGoodknxCnQY@eva-u3-express.aevwktt.mongodb.net/?appName=eva-u3-express";

const client = new MongoClient(uri);

export default client;