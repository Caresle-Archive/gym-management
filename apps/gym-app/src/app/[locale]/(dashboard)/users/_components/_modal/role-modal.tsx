"use client"
import Icons from "@/components/icons"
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
import { langNamespace } from "@/constants/langNamespace"
import { useRoleStore } from "../../_states/role.state"
import PermissionItem from "../permission-item"

export default function RoleModal() {
	const { update, show, item } = useRoleStore(state => state)
	const t = useTranslations()
	const tUsers = useTranslations(langNamespace.users)

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="4xl"
		>
			<ModalContent>
				<ModalHeader className="flex items-center gap-2">
					<Icons.Misc.Users />
					{tUsers("modalTitle")}
				</ModalHeader>
				<ModalBody>
					<div className="grid grid-cols-2 gap-2">
						<Input
							placeholder="Role Name"
							label="Role Name"
							startContent={<Icons.Misc.User />}
						/>
					</div>
					<div className="flex flex-col overflow-y-auto h-[350px] bg-neutral-100 rounded-lg">
						<div className="mt-2 grid grid-cols-2 overflow-y-auto h-fit p-2 gap-2">
							{Array.from({ length: 6 }).map((_, index) => (
								<PermissionItem key={index} />
							))}
						</div>
					</div>
				</ModalBody>
				<ModalFooter>
					<Button variant="ghost" onPress={() => update({ show: false })}>
						{t("cancel")}
					</Button>
					<Button color="primary" onPress={() => {}}>
						{t("confirm")}
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
