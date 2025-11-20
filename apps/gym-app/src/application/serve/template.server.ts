import { PostgreTemplateRepository } from "@/infrastructure/repository/invoice/postgre-template.repository"
import { TemplateService } from "../services/template.service"

export const templateService = new TemplateService(
	new PostgreTemplateRepository(),
)
