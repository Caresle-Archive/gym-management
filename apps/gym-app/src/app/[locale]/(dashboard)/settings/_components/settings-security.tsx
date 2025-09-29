import { langNamespace } from "@/constants/langNamespace"
import { Button, Card, CardBody, CardHeader, Divider } from "@heroui/react"
import { useTranslations } from "next-intl"

const SecurityCard = ({
	title,
	description,
	actionText,
}: {
	title: string
	description: string
	actionText: string
}) => {
	return (
		<div className="flex flex-col gap-2">
			<div>
				<h3 className="font-semibold">{title}</h3>
				<p className="text-slate-500">{description}</p>
			</div>
			<Button className="w-fit" variant="bordered">
				{actionText}
			</Button>
		</div>
	)
}

export default function SettingsSecurity() {
	const t = useTranslations(langNamespace.settings)

	return (
		<Card>
			<CardHeader className="flex flex-col items-start">
				<h3 className="font-semibold">{t("securityTitle")}</h3>
				<p className="text-slate-500">{t("securityDescription")}</p>
			</CardHeader>
			<CardBody>
				<SecurityCard
					title={t("security.password")}
					description={t("security.passwordDescription")}
					actionText={t("security.passwordChange")}
				/>

				<Divider className="my-2" />
				<SecurityCard
					title={t("security.2fa")}
					description={t("security.2faDescription")}
					actionText={t("security.2faEnable")}
				/>

				<Divider className="my-2" />
				<SecurityCard
					title={t("security.login")}
					description={t("security.loginDescription")}
					actionText={t("security.loginAction")}
				/>
				<Divider className="my-2" />

				<div className="flex flex-col gap-2">
					<div>
						<h3 className="font-semibold">{t("security.deleteAccount")}</h3>
						<p className="text-slate-500">
							{t("security.deleteAccountDescription")}
						</p>
					</div>
					<Button className="w-fit" color="danger">
						{t("security.deleteAccount")}
					</Button>
				</div>
			</CardBody>
		</Card>
	)
}
