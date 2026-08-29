import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

//create the connection and this means our server is now client
//we want to be a new instance of client pg that connect server to the DB
const pgclient = new pg.Client(process.env.DATABASE_URL);
// const client = new pg.Client({ connectionString: process.env.DATABASE_URL,  ssl: { rejectUnauthorized: false } });

//take care of my errors
pgclient.on('error', err => console.error(err));

export default pgclient;
