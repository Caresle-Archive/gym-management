"use server"
import { COOKIES_KEYS } from "@/constants/cookiesKeys"
import {
	LANGUAGE_SUPPORT,
	LanguageSupportItem,
} from "@/constants/langNamespace"
import { cookies } from "next/headers"

export const saveLangaugePreference = async (language: LanguageSupportItem) => {
	const cookieStore = await cookies()

	cookieStore.set(COOKIES_KEYS.LANGUAGE_PREFERENCE, language.key, {
		expires: new Date(Date.now() + 31536000000),
		maxAge: 31536000,
	})
}

export const getLanguagePreference = async (): Promise<string> => {
	const cookieStore = await cookies()
	return (
		cookieStore.get(COOKIES_KEYS.LANGUAGE_PREFERENCE)?.value ||
		LANGUAGE_SUPPORT.en.key
	)
}
