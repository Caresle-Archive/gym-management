import { PostgreAuthRepository } from "@/infrastructure/repository/auth/postgre-auth.repository"
import { AuthService } from "../services/auth.service"

export const authService = new AuthService(new PostgreAuthRepository())
