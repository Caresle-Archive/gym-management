import { mailHtmlTemplates } from "@/constants/mailHtmlTemplates"
import { FailedSendEmailError } from "@/domain/errors/shared-media/failed-send-email.error"
import { ShareMediaRepository } from "@/domain/repositories/share-media.repository"
import { sendMail } from "@/lib/mail"

export class EmailShareMediaRepository implements ShareMediaRepository {
	async sendPDF(
		buffer: Buffer,
		recipient: string,
		options?: object,
	): Promise<boolean | Error> {
		try {
			await sendMail({
				subject: "Invoice of your recent subscription",
				to: recipient,
				emailContent: mailHtmlTemplates.invoice(),
				isHtml: true,
				attachments: [{ filename: "invoice.txt", content: buffer }],
			})
			return true
		} catch (error) {
			console.error(error)
			return new FailedSendEmailError()
		}
	}
}
