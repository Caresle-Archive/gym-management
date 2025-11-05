export const mailHtmlTemplates = {
	invoice: () => `
        <html>
            <head>
                <style>
                    * {
                        font-family: Arial, sans-serif;
                    }
                </style>
            </head>
            <body>
                <h1>Thank you for your subscription</h1>
                <p>
                    We appreciate your support. Your invoice is attached to this email
                </p>
            </body>
        </html>
    `,
} as const
