import { AuthService } from "../services/auth.service"
import { ApiAuthRepository } from "@/infrastructure/repository/auth/api-auth.repository"

export const authConsumer = new AuthService(new ApiAuthRepository())
