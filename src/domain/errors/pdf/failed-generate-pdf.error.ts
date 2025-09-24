export class FailedGeneratePDFError extends Error {
	constructor(message = "Failed to generate PDF") {
		super(message)
		this.name = "FailedGeneratePDFError"
		Object.setPrototypeOf(this, FailedGeneratePDFError.prototype)
	}
}
