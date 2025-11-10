"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import {
	Button,
	Input,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
} from "@heroui/react"
import { useTranslations } from "next-intl"
import { useDeleteAccountStore } from "../../_states/delete-account.state"
import { useState } from "react"
import { useAuth } from "@/providers/auth-provider"
import { useMutation } from "@tanstack/react-query"
import { authConsumer } from "@/application/client/auth.client"
import { redirect } from "next/navigation"
import { useRouter } from "@/i18n/navigation"

export default function DeleteAccountModal() {
	const { update, show } = useDeleteAccountStore(state => state)
	const tSettings = useTranslations(langNamespace.settings)
	const t = useTranslations()
	const [password, setPassword] = useState("")
	const { userdata } = useAuth()
	const router = useRouter()

	const mut = useMutation({
		mutationFn: () =>
			authConsumer.deleteAccount(userdata?.username ?? "", password),
		onSuccess: () => {
			update({ show: false })
			router.push("/login")
		},
	})

	const onConfirmDeleteAccount = () => {
		if (!userdata) return

		mut.mutate()
	}

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="xl"
		>
			<ModalContent>
				<ModalHeader className="flex items-center gap-2 text-red-500">
					<Icons.Misc.Warning />
					{tSettings("security.deleteAccount")}
				</ModalHeader>
				<ModalBody>
					<div className="bg-red-50 p-2 rounded-lg flex flex-col items-center gap-2 font-semibold text-red-600">
						<Icons.Misc.Warning className="size-12" />
						<p className="text-center">
							{tSettings("security.deleteAccountWarning")}
						</p>
					</div>
					<Input
						label={tSettings("security.password")}
						type={"password"}
						value={password}
						onChange={e => setPassword(e.target.value)}
						placeholder={tSettings("security.password")}
						startContent={<Icons.Misc.Key />}
					/>
				</ModalBody>
				<ModalFooter>
					<Button variant="ghost" onPress={() => update({ show: false })}>
						{t("cancel")}
					</Button>
					<Button
						color="danger"
						onPress={onConfirmDeleteAccount}
						isDisabled={password.trim().length <= 0}
					>
						{t("confirm")}
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
