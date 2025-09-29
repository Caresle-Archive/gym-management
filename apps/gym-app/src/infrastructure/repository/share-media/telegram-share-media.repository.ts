import { ShareMediaRepository } from "@/domain/repositories/share-media.repository"

export class TelegramShareMediaRepository implements ShareMediaRepository {
	async sendPDF(
		buffer: Buffer,
		recipient: string,
		options?: object,
	): Promise<boolean | Error> {
		// TODO: Implement Telegram sending logic
		return true
	}
}
