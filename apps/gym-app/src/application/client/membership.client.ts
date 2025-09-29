import { ApiMembershipRepository } from "@/infrastructure/repository/membership/api-membership.repository"
import { MembershipService } from "../services/membership.service"

export const membershipConsumer = new MembershipService(
	new ApiMembershipRepository(),
)
