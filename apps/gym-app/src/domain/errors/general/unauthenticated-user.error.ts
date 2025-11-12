export class UnauthenticatedUserError extends Error {
	constructor(message?: string) {
		super(message)
		this.name = "UnauthenticatedUserError"
	}
}
