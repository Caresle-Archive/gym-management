import { ApiInvoiceRepository } from "@/infrastructure/repository/invoice/api-invoice.repository"
import { InvoiceService } from "../services/invoice.service"

export const invoiceConsumer = new InvoiceService(new ApiInvoiceRepository())
