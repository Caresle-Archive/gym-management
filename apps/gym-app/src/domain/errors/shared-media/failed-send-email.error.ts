export class FailedSendEmailError extends Error {
	constructor(message = "Failed to send email") {
		super(message)
		this.name = "FailedSendEmailError"
		Object.setPrototypeOf(this, FailedSendEmailError.prototype)
	}
}
