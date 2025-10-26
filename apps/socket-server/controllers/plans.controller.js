const SOCKET_EVENTS = {
	REFRESH_PLANS: "REFRESH_PLANS",
	PLAN_LOCK_RESOURCE: "PLAN_LOCK_RESOURCE",
	PLAN_UNLOCK_RESOURCE: "PLAN_UNLOCK_RESOURCE",
}

const socketPlansController = socket => {
	socket.on(SOCKET_EVENTS.REFRESH_PLANS, data => {
		socket.broadcast.emit(SOCKET_EVENTS.REFRESH_PLANS, data)
	})

	socket.on(SOCKET_EVENTS.PLAN_LOCK_RESOURCE, data => {
		socket.broadcast.emit(SOCKET_EVENTS.PLAN_LOCK_RESOURCE, data)
	})

	socket.on(SOCKET_EVENTS.PLAN_UNLOCK_RESOURCE, data => {
		socket.broadcast.emit(SOCKET_EVENTS.PLAN_UNLOCK_RESOURCE, data)
	})
}

export default socketPlansController
