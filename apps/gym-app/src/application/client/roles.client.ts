import { ApiRoleRepository } from "@/infrastructure/repository/roles/api-role.repository"
import { RolesService } from "../services/roles.service"

export const rolesConsumer = new RolesService(new ApiRoleRepository())
