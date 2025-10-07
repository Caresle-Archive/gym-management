import { PostgreInvoiceRepository } from "@/infrastructure/repository/invoice/postgre-invoice.repository"
import { InvoiceService } from "../services/invoice.service"

export const invoiceService = new InvoiceService(new PostgreInvoiceRepository())
