"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { useRouter } from "@/i18n/navigation"
import {
	Button,
	Card,
	CardBody,
	CardFooter,
	CardHeader,
	Input,
} from "@heroui/react"
import { useTranslations } from "next-intl"
import React from "react"

export default function LoginPage() {
	const t = useTranslations(langNamespace.login)
	const router = useRouter()

	const onLogin = () => {
		router.push("/dashboard")
	}

	return (
		<div className="h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-blue-100">
			<Card className="w-1/4 max-w-[300px]">
				<CardHeader className="flex items-center justify-center flex-col gap-2">
					<h1 className="text-2xl font-bold text-center">{t("title")}</h1>
					<p className="text-slate-500">{t("description")}</p>
				</CardHeader>
				<CardBody>
					<div className="flex flex-col gap-2">
						<Input
							placeholder="John Doe"
							label={t("username")}
							startContent={<Icons.Misc.User />}
						/>
						<Input
							placeholder="...."
							type="password"
							label={t("password")}
							startContent={<Icons.Actions.Show />}
						/>
					</div>
				</CardBody>
				<CardFooter>
					<Button color="primary" className="w-full" onPress={onLogin}>
						{t("login")}
					</Button>
				</CardFooter>
			</Card>
		</div>
	)
}
