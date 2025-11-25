import { RolesService } from "../services/roles.service"
import { PostgreRoleRepository } from "@/infrastructure/repository/roles/postgre-role.repository"

export const rolesService = new RolesService(new PostgreRoleRepository())
