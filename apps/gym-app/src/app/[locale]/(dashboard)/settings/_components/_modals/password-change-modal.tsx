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
import { usePasswordChangeStore } from "../../_states/password-change.state"
import { useState } from "react"

export default function PasswordChangeModal() {
	const { update, show } = usePasswordChangeStore(state => state)
	const tSettings = useTranslations(langNamespace.settings)
	const t = useTranslations()
	const [showPassword, setShowPassword] = useState(false)

	const [password, setPassword] = useState("")
	const [confirmPassword, setConfirmPassword] = useState("")

	const RevealPasswordButton = () => {
		return (
			<Button
				variant="light"
				disableAnimation
				onPress={() => setShowPassword(!showPassword)}
				isIconOnly
			>
				{showPassword ? <Icons.Actions.Hide /> : <Icons.Actions.Show />}
			</Button>
		)
	}

	const onConfirmPasswordChange = () => {
		console.log(password)
		console.log(confirmPassword)
	}

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="xl"
		>
			<ModalContent>
				<ModalHeader className="flex items-center gap-2">
					<Icons.Misc.Users />
					{tSettings("security.password")}
				</ModalHeader>
				<ModalBody>
					<Input
						label={tSettings("security.newPassword")}
						type={showPassword ? "text" : "password"}
						placeholder={tSettings("security.password")}
						startContent={<Icons.Misc.User />}
						endContent={<RevealPasswordButton />}
						onChange={e => setPassword(e.target.value)}
					/>
					<Input
						label={tSettings("security.confirmPassword")}
						type={showPassword ? "text" : "password"}
						placeholder={tSettings("security.password")}
						startContent={<Icons.Misc.User />}
						endContent={<RevealPasswordButton />}
						onChange={e => setConfirmPassword(e.target.value)}
					/>
				</ModalBody>
				<ModalFooter>
					<Button variant="ghost" onPress={() => update({ show: false })}>
						{t("cancel")}
					</Button>
					<Button color="primary" onPress={onConfirmPasswordChange}>
						{t("confirm")}
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
