const { Client } = require("pg");

const client = new Client({
  host: process.env?.DB_HOST || "localhost",
  port: process.env?.DB_PORT || 5432,
  user: process.env?.DB_USER || "postgres",
  password: process.env?.DB_PW || "password",
  database: process.env?.DB_NAME || "database",
});

async function dbConnect() {
  try {
    await client.connect();
    console.log("Connected to PostgreSQL");

    const result = await client.query("SELECT NOW() AS current_time");
    console.log("Database connected! Server time:", result.rows[0].current_time);
  } catch (error) {
    console.error("Database error:", error.message);
  } 
}

async function dbClose() {
    await client.end();
    console.log("Database Disconnected");
}

module.exports = {
	dbConnect, dbClose
}
