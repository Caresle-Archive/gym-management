import dotenv from "dotenv"
dotenv.config()
import express from "express"
import { createServer } from "node:http"
import { Server } from "socket.io"

import socketClientController from "./controllers/client.controller.js"
import socketEquipmentController from "./controllers/equipment.controller.js"
import socketInvoicesController from "./controllers/invoices.controller.js"
import socketPlansController from "./controllers/plans.controller.js"
import socketSubscriptionsController from "./controllers/subscriptions.controller.js"
import socketDashboardController from "./controllers/dashboard.controller.js"

const PORT = process.env.WS_PORT || 4000

const app = express()
const server = createServer(app)
const io = new Server(server, {
	cors: {
		origin: "*",
	},
})

app.get("/", (_, res) => res.json({ message: "Socket server is running" }))

io.on("connection", socket => {
	console.log("a user connected:", socket.id)

	socket.on("disconnect", () => {
		console.log("client disconnected:", socket.id)
	})

	socketClientController(socket)
	socketEquipmentController(socket)
	socketInvoicesController(socket)
	socketPlansController(socket)
	socketSubscriptionsController(socket)
	socketDashboardController(socket)
})

server.listen(PORT, () => {
	console.log(`Socket server listening on port ${PORT}`)
})
