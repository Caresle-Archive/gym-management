"use client"

import { Button } from "@heroui/react"
import { useTranslations } from "next-intl"

export default function Home() {
	const t = useTranslations()

	return (
		<div>
			<h1>Gym Management</h1>
			<Button color="primary">Click me</Button>
			<div>{t("hello")}</div>
		</div>
	)
}
