import  { Db, MongoClient } from 'mongodb';
import dotenv from 'dotenv';
dotenv.config();

const client=new MongoClient(process.env.DB_URL as string)
let database:Db;

export const databaseconnect=async()=>{
    try{
   await client.connect();
   database=client.db(process.env.DB as string)
    console.log("database connected")
    }catch(err){
        throw new Error("database connection failed")
    }
}
 export const getdatabase=():Db=>{
if(!database){
    console.log("connect to the database first") 
}
return database
 }




