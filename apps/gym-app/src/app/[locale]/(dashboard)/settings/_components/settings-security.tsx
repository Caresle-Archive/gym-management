import { langNamespace } from "@/constants/langNamespace"
import { Button, Card, CardBody, CardHeader, Divider } from "@heroui/react"
import { useTranslations } from "next-intl"
import { usePasswordChangeStore } from "../_states/password-change.state"
import { useDeleteAccountStore } from "../_states/delete-account.state"
import { useLoginSessionStore } from "../_states/view-login-sessions.state"

const SecurityCard = ({
	title,
	description,
	actionText,
	onClick,
}: {
	title: string
	description: string
	actionText: string
	onClick?: () => void
}) => {
	return (
		<div className="flex flex-col gap-2">
			<div>
				<h3 className="font-semibold">{title}</h3>
				<p className="text-slate-500">{description}</p>
			</div>
			<Button className="w-fit" variant="bordered" onPress={onClick}>
				{actionText}
			</Button>
		</div>
	)
}

export default function SettingsSecurity() {
	const t = useTranslations(langNamespace.settings)
	const { update: updatePassword } = usePasswordChangeStore.getState()
	const { update: updateDeleteAccount } = useDeleteAccountStore.getState()
	const { update: updateLoginSession } = useLoginSessionStore.getState()

	const onPasswordChange = () => {
		updatePassword({ show: true })
	}

	const onDeleteAccount = () => {
		updateDeleteAccount({ show: true })
	}

	const onViewLoginSessions = () => {
		updateLoginSession({ show: true })
	}

	return (
		<Card className="dark:bg-neutral-800">
			<CardHeader className="flex flex-col items-start">
				<h3 className="font-semibold dark:text-neutral-100">
					{t("securityTitle")}
				</h3>
				<p className="text-neutral-500 dark:text-neutral-400">
					{t("securityDescription")}
				</p>
			</CardHeader>
			<CardBody>
				<SecurityCard
					title={t("security.password")}
					description={t("security.passwordDescription")}
					actionText={t("security.passwordChange")}
					onClick={onPasswordChange}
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
					onClick={onViewLoginSessions}
				/>
				<Divider className="my-2" />

				<div className="flex flex-col gap-2">
					<div>
						<h3 className="font-semibold dark:text-neutral-100">
							{t("security.deleteAccount")}
						</h3>
						<p className="text-neutral-500 dark:text-neutral-400">
							{t("security.deleteAccountDescription")}
						</p>
					</div>
					<Button className="w-fit" color="danger" onPress={onDeleteAccount}>
						{t("security.deleteAccount")}
					</Button>
				</div>
			</CardBody>
		</Card>
	)
}
