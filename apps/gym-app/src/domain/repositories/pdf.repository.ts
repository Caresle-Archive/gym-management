export interface PDFRepository {
	generatePDF(htmlContent: string): Promise<Buffer | Error>
	savePDFToFile(buffer: Buffer, filePath: string): Promise<boolean | Error>
}
