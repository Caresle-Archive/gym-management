/*
General repository for sharing PDF files via different media (email, WhatsApp, Telegram, etc).
Implementations should handle the integration details for each service.
*/

export interface ShareMediaRepository {
	/**
	 * Send a PDF buffer to a recipient via the chosen media.
	 * @param buffer PDF file buffer
	 * @param recipient Email address, phone number, or chat ID
	 * @param options Optional media-specific options
	 */
	sendPDF(
		buffer: Buffer,
		recipient: string,
		options?: object,
	): Promise<boolean | Error>
}
