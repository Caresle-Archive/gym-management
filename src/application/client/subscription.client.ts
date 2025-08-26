import { ApiSubscriptionRepository } from "@/infrastructure/repository/subscription/api-subscription.repository"
import { SubscriptionService } from "../services/subscription.service"

export const subscriptionConsumer = new SubscriptionService(
	new ApiSubscriptionRepository(),
)
