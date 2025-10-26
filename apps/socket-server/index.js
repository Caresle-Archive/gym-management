import dotenv from "dotenv"
dotenv.config()
import express from "express"
import { createServer } from "node:http"
import { Server } from "socket.io"

const PORT = process.env.WS_PORT || 4000

const app = express()
const server = createServer(app)
const io = new Server(server)

app.get("/", (_, res) => res.json({ message: "Socket server is running" }))

io.on("connection", socket => {
	console.log("a user connected:", socket.id)

	socket.on("disconnect", () => {
		console.log("client disconnected:", socket.id)
	})
})

server.listen(PORT, () => {
	console.log(`Socket server listening on port ${PORT}`)
})
