import dotenv from "dotenv"
dotenv.config()
import pg from "pg"
const { Pool } = pg

const pool = new Pool({
	user: process.env.DB_USERNAME,
	password: String(process.env.DB_PASSWORD),
	database: process.env.DB_DATABASE,
	port: Number(process.env.DB_PORT),
	host: process.env.DB_HOST || "localhost",
})

pool.on("error", (err, client) => {
	console.error("Unexpected error on idle client", err)
	client.release()
	pool.end()
	process.exit(-1)
})

export const pgQuery = async (query, params = []) => {
	const client = await pool.connect()
	try {
		const res = await client.query(query, params)
		console.log("Query executed successfully")
		return res.rows
	} catch (error) {
		console.error("Error executing query:", error)
	} finally {
		client.release()
	}
}
