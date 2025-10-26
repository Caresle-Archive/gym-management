const SOCKET_EVENTS = {
	REFRESH_CLIENTS: "REFRESH_CLIENTS",
	REFRESH_CLIENT_FILES: "REFRESH_CLIENT_FILES",
	REFRESH_CLIENT_SUBSCRIPTIONS: "REFRESH_CLIENT_SUBSCRIPTIONS",
	CLIENT_LOCK_RESOURCE: "CLIENT_LOCK_RESOURCE",
	CLIENT_UNLOCK_RESOURCE: "CLIENT_UNLOCK_RESOURCE",
}

const socketClientController = socket => {
	socket.on(SOCKET_EVENTS.REFRESH_CLIENTS, data => {
		socket.broadcast.emit(SOCKET_EVENTS.REFRESH_CLIENTS, data)
	})

	socket.on(SOCKET_EVENTS.REFRESH_CLIENT_FILES, data => {
		socket.broadcast.emit(SOCKET_EVENTS.REFRESH_CLIENT_FILES, data)
	})

	socket.on(SOCKET_EVENTS.REFRESH_CLIENT_SUBSCRIPTIONS, data => {
		socket.broadcast.emit(SOCKET_EVENTS.REFRESH_CLIENT_SUBSCRIPTIONS, data)
	})

	/**
	 * data: { clientId: string, resourceAction: "DELETE" | "UPDATE" | "HISTORY" }
	 */
	socket.on(SOCKET_EVENTS.CLIENT_LOCK_RESOURCE, data => {
		socket.broadcast.emit(SOCKET_EVENTS.CLIENT_LOCK_RESOURCE, data)
	})

	socket.on(SOCKET_EVENTS.CLIENT_UNLOCK_RESOURCE, data => {
		socket.broadcast.emit(SOCKET_EVENTS.CLIENT_UNLOCK_RESOURCE, data)
	})
}

export default socketClientController
