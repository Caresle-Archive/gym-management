import { LocalStorageRepository } from "@/infrastructure/repository/storage/local-storage.repository"
import { StorageService } from "../services/storage.service"

export const storageService = new StorageService(new LocalStorageRepository())
