import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';
dotenv.config();
const client = new MongoClient(process.env.DB_URL);
let database;
export const databaseconnect = async () => {
    try {
        await client.connect();
        database = client.db(process.env.DB);
        console.log("database connected");
    }
    catch (err) {
        throw new Error("database connection failed");
    }
};
export const getdatabase = () => {
    if (!database) {
        console.log("connect to the database first");
    }
    return database;
};
//# sourceMappingURL=connect.js.map