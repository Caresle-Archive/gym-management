const SOCKET_EVENTS = {
	REFRESH_INVOICES: "REFRESH_INVOICES",
	INVOICE_LOCK_RESOURCE: "INVOICE_LOCK_RESOURCE",
	INVOICE_UNLOCK_RESOURCE: "INVOICE_UNLOCK_RESOURCE",
}

const socketInvoicesController = socket => {
	socket.on(SOCKET_EVENTS.REFRESH_INVOICES, data => {
		socket.broadcast.emit(SOCKET_EVENTS.REFRESH_INVOICES, data)
	})

	socket.on(SOCKET_EVENTS.INVOICE_LOCK_RESOURCE, data => {
		socket.broadcast.emit(SOCKET_EVENTS.INVOICE_LOCK_RESOURCE, data)
	})

	socket.on(SOCKET_EVENTS.INVOICE_UNLOCK_RESOURCE, data => {
		socket.broadcast.emit(SOCKET_EVENTS.INVOICE_UNLOCK_RESOURCE, data)
	})
}

export default socketInvoicesController
