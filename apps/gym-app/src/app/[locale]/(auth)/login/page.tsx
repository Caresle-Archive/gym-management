"use client"
import { authConsumer } from "@/application/client/auth.client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { useRouter } from "@/i18n/navigation"
import {
	addToast,
	Button,
	Card,
	CardBody,
	CardFooter,
	CardHeader,
	Input,
} from "@heroui/react"
import { useMutation } from "@tanstack/react-query"
import { useTranslations } from "next-intl"
import { useState } from "react"

export default function LoginPage() {
	const t = useTranslations(langNamespace.login)
	const router = useRouter()
	const [username, setUsername] = useState("")
	const [password, setPassword] = useState("")

	const mut = useMutation({
		mutationFn: () => authConsumer.login({ username, password }),
		onSuccess: (value: string) => {
			if (!value) {
				generalError()
				return
			}
			router.push("/dashboard")
		},
	})

	const generalError = () => {
		addToast({
			color: "danger",
			title: t("loginErrorTitle"),
		})
	}

	const onLogin = () => {
		if (!username || !password) {
			generalError()
			return
		}

		mut.mutate()
	}

	return (
		<div className="h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-blue-100 dark:from-neutral-900 dark:to-neutral-800">
			<Card className="w-1/4 max-w-[300px] dark:bg-neutral-900">
				<CardHeader className="flex items-center justify-center flex-col gap-2">
					<h1 className="text-2xl font-bold text-center dark:text-neutral-100">
						{t("title")}
					</h1>
					<p className="text-neutral-500 dark:text-neutral-400">
						{t("description")}
					</p>
				</CardHeader>
				<CardBody>
					<div className="flex flex-col gap-2">
						<Input
							placeholder="John Doe"
							label={t("username")}
							startContent={<Icons.Misc.User />}
							value={username}
							onChange={e => setUsername(e.target.value)}
						/>
						<Input
							placeholder="...."
							type="password"
							label={t("password")}
							startContent={<Icons.Actions.Show />}
							value={password}
							onChange={e => setPassword(e.target.value)}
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
