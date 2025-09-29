export class NotFoundTemplateError extends Error {
	constructor(message = "Template not found") {
		super(message)
		this.name = "NotFoundTemplateError"
		Object.setPrototypeOf(this, NotFoundTemplateError.prototype)
	}
}
