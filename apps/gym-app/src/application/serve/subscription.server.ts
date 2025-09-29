import { PostgreSubscriptionRepository } from "@/infrastructure/repository/subscription/postgre-subscription.repository"
import { SubscriptionService } from "../services/subscription.service"

export const subscriptionService = new SubscriptionService(
	new PostgreSubscriptionRepository(),
)
