import { ShareMediaRepository } from "@/domain/repositories/share-media.repository"

export class WhatsAppShareMediaRepository implements ShareMediaRepository {
	async sendPDF(
		buffer: Buffer,
		recipient: string,
		options?: object,
	): Promise<boolean | Error> {
		// TODO: Implement WhatsApp sending logic
		return true
	}
}
