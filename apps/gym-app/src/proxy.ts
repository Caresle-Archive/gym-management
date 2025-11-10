import createMiddleware from "next-intl/middleware"
import { routing } from "./i18n/routing"
import { NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"
import { COOKIES_KEYS } from "./constants/cookiesKeys"
import { LANGUAGE_SUPPORT } from "./constants/langNamespace"

// const i18nMiddleware = createMiddleware(routing)

export default async function proxy(req: NextRequest) {
	const path = req.nextUrl.pathname
	const cookieStore = await cookies()
	const lang =
		cookieStore.get(COOKIES_KEYS.LANGUAGE_PREFERENCE)?.value ||
		LANGUAGE_SUPPORT.en.key

	if (!path.startsWith(`/${lang}/`)) {
		const newPath = new URL(
			`/${lang}${path.replace(/^\/[a-zA-Z-]+\//, "/")}`,
			req.url,
		)
		return NextResponse.redirect(newPath)
	}

	const i18nMiddleware = createMiddleware({
		locales: routing.locales,
		defaultLocale: lang as (typeof routing.locales)[number],
	})

	const response = i18nMiddleware(req)
	return response
}

export const config = {
	// Match all pathnames except for
	// - … if they start with `/api`, `/trpc`, `/_next` or `/_vercel`
	// - … the ones containing a dot (e.g. `favicon.ico`)
	matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
}
