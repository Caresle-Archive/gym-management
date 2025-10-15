import { ApiFileRepository } from "@/infrastructure/repository/file/api-file.repository"
import { FileService } from "../services/file.service"

export const fileConsumer = new FileService(new ApiFileRepository())
