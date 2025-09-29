import { PDFRepository } from "@/domain/repositories/pdf.repository"
import puppeteer from "puppeteer"

export class PuppeteerPDFRepository implements PDFRepository {
	async generatePDF(htmlContent: string): Promise<Buffer | Error> {
		try {
			const browser = await puppeteer.launch()
			const page = await browser.newPage()

			await page.setContent(htmlContent, {
				waitUntil: "networkidle0",
			})

			const pdfBuffer = await page.pdf({
				format: "A4",
			})

			await browser.close()

			return pdfBuffer as Buffer
		} catch (error) {
			console.error("Error generating PDF:", error)
			return Promise.resolve(new Error("Failed to generate PDF"))
		}
	}

	savePDFToFile(buffer: Buffer, filePath: string): Promise<boolean | Error> {
		throw new Error("Method not implemented.")
	}
}
