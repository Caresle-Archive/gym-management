import { PostgreClientRepository } from "@/infrastructure/repository/client/postgre-client.repository"
import { ClientService } from "../services/client.service"

export const clientService = new ClientService(new PostgreClientRepository())
