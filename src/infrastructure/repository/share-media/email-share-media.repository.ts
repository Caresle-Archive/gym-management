import { ShareMediaRepository } from "@/domain/repositories/share-media.repository"

export class EmailShareMediaRepository implements ShareMediaRepository {
	async sendPDF(
		buffer: Buffer,
		recipient: string,
		options?: object,
	): Promise<boolean | Error> {
		// TODO: Implement email sending logic
		return true
	}
}
