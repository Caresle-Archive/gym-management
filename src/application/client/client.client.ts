import { ApiClientRepository } from "@/infrastructure/repository/client/api-client.repository"
import { ClientService } from "../services/client.service"

export const clientConsumer = new ClientService(new ApiClientRepository())
