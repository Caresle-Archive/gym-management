import { ApiTemplateRepository } from "@/infrastructure/repository/invoice/api-template.repository"
import { TemplateService } from "../services/template.service"

export const templateConsumer = new TemplateService(new ApiTemplateRepository())
