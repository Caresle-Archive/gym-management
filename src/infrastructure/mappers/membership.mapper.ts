import { Membership } from "@/domain/entities/membership"

export class MembershipMapper {
	static fromJson(json: Record<string, any>): Membership {
		return {
			id: json.id,
			name: json.name,
		}
	}
}
