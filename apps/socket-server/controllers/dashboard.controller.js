const SOCKET_EVENTS = {
	REFRESH_DASHBOARD: "REFRESH_DASHBOARD",
}

const socketDashboardController = socket => {
	socket.on(SOCKET_EVENTS.REFRESH_DASHBOARD, data => {
		socket.broadcast.emit(SOCKET_EVENTS.REFRESH_DASHBOARD, data)
	})
}

export default socketDashboardController
