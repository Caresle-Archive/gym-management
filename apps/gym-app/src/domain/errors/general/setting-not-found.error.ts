export class SettingNotFoundError extends Error {
	constructor(message?: string) {
		super(message)
		this.name = "SettingNotFoundError"
	}
}
