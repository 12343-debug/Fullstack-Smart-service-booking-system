const mongoose = require("mongoose");

let cached = global.__smartServiceMongo;

if (!cached) {
  cached = global.__smartServiceMongo = { conn: null, promise: null };
}

const buildMongoUri = () => {
  const user = process.env.MONGO_USER?.trim();
  const pass = process.env.MONGO_PASS?.trim();
  const host = process.env.MONGO_HOST?.trim();
  const dbName = process.env.MONGO_DB?.trim() || "smart-service-booking";

  if (user && pass && host) {
    return `mongodb+srv://${encodeURIComponent(user)}:${encodeURIComponent(pass)}@${host}/${dbName}?retryWrites=true&w=majority`;
  }

  if (process.env.MONGO_URI?.trim()) {
    return process.env.MONGO_URI.trim();
  }

  return "";
};

const connectDB = async () => {
  if (cached.conn) {
    return cached.conn;
  }

  const mongoUri = buildMongoUri();
  if (!mongoUri) {
    console.log("DB error: MONGO_URI missing");
    return null;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(mongoUri, {
        bufferCommands: false,
        serverSelectionTimeoutMS: 15000,
      })
      .then((connection) => {
        console.log("mongoDb connected");
        return connection;
      })
      .catch((error) => {
        cached.promise = null;
        console.log("DB error", error);
        throw error;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
};

module.exports = connectDB;
