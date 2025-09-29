import { PostgreMembershipRepository } from "@/infrastructure/repository/membership/postgre-membership.repository"
import { MembershipService } from "../services/membership.service"

export const membershipService = new MembershipService(
	new PostgreMembershipRepository(),
)
