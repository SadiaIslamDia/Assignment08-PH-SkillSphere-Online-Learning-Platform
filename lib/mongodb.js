import { MongoClient } from "mongodb";

// Use a fallback URI only during build if .env.local is not present yet
const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/skillsphere";

let client;

if (process.env.NODE_ENV === "development") {
  // Reuse the same MongoClient across hot reloads in development
  if (!global._mongoClient) {
    global._mongoClient = new MongoClient(uri);
  }
  client = global._mongoClient;
} else {
  client = new MongoClient(uri);
}

export const db = client.db();
