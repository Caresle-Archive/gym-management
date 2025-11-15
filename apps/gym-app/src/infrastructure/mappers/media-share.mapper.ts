import {
	MediaShare,
	MediaShareEmailOptions,
	MediaSharePhoneOptions,
} from "@/domain/entities/media-share"

export class MediaShareMapper {
	static fromRecord(record: Record<string, any>): MediaShare {
		const options =
			record.options_type === "email"
				? ({} as MediaShareEmailOptions)
				: ({} as MediaSharePhoneOptions)

		return {
			id: record.media_share_id,
			name: record.name,
			enabled: record.enabled,
			options,
		}
	}
}
