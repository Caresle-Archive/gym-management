import { createTransport } from "nodemailer"

const transporter = createTransport({
	port: 1025,
	secure: false,
	auth: {
		user: process.env.MAIL_USER,
		pass: process.env.MAIL_PASSWORD,
	},
})

interface SendMailOptions {
	to: string
	subject: string
	emailContent: string
	isHtml?: boolean
	attachments?: Array<{
		filename: string
		content: Buffer | string
	}>
}

export const sendMail = async ({
	to,
	subject,
	emailContent,
	isHtml = false,
	attachments,
}: SendMailOptions): Promise<boolean> => {
	try {
		await transporter.sendMail({
			from: "test@test.com",
			to,
			subject,
			html: isHtml ? emailContent : undefined,
			text: !isHtml ? emailContent : undefined,
			attachments,
		})

		return true
	} catch (error) {
		console.error("Error sending email:", error)
		return false
	}
}
