import { ApiSubscriptionHistoryRepository } from "@/infrastructure/repository/subscription/history/api-subscription-history.repository"
import { SubscriptionHistoryService } from "../services/subscription-history.service"

export const subscriptionHistoryConsumer = new SubscriptionHistoryService(
	new ApiSubscriptionHistoryRepository(),
)
