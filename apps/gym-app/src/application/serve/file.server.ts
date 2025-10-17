import { PostgreFileRepository } from "@/infrastructure/repository/file/postgre-file.repository"
import { FileService } from "../services/file.service"

export const fileService = new FileService(new PostgreFileRepository())
