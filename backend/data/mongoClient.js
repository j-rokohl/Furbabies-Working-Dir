import { MongoClient } from "mongodb";

let client;
let database;

export async function connectDatabase() {
    const uri = process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017";
    const databaseName = process.env.MONGODB_DB ?? "pet_shelter";

    client = new MongoClient(uri);
    await client.connect();

    database = client.db(databaseName);
    await database.command({ ping: 1 });

    console.log(`Connected to MongoDB database: ${databaseName}`);
}

export function getAuthCollection() {
    if (!database) {
        throw new Error("MongoDB is not connected yet.");
    }
    return database.collection("users");
}

export function getPetsCollection() {
    if (!database) {
        throw new Error("MongoDB is not connected yet.");
    }
    return database.collection("pets");
}

export async function closeDatabase(params) {
    if (client) {
        await client.close();
    }
}