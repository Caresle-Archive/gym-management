import { PostgreSubscriptionHistoryRepository } from "@/infrastructure/repository/subscription/history/postgre-subscription-history.repository"
import { SubscriptionHistoryService } from "../services/subscription-history.service"

export const subscriptionHistoryService = new SubscriptionHistoryService(
	new PostgreSubscriptionHistoryRepository(),
)
