"use client"
import Icons from "@/components/icons"
import {
	Button,
	Chip,
	Input,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
	Select,
	SelectItem,
	Switch,
} from "@heroui/react"
import { useTranslations } from "next-intl"
import { useUserStore } from "../../_states/user.state"
import { langNamespace } from "@/constants/langNamespace"

const PermissionItem = () => {
	return (
		<div className="bg-white rounded-lg p-2 flex items-center justify-between transition-all ring-0 hover:ring-2 hover:ring-primary-300 cursor-pointer hover:bg-primary-50">
			<div className="flex items-center gap-2">
				<Chip color="secondary" variant="flat">
					READ
				</Chip>
				<div>Permission</div>
			</div>
			<Switch />
		</div>
	)
}

const SelectRoleAlert = () => {
	return (
		<div className="mt-2 flex flex-col justify-center items-center overflow-y-auto bg-warning-50 text-warning rounded-lg p-2 gap-2 font-semibold">
			<Icons.Misc.HelpCircle className="size-28" />
			<p>Please select a role to load associated permissions.</p>
		</div>
	)
}

export default function UserModal() {
	const { update, show, item } = useUserStore(state => state)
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
							placeholder="Username"
							label="Username"
							startContent={<Icons.Misc.User />}
						/>
						<Input
							placeholder="Email"
							label="Email"
							type="email"
							startContent={<Icons.Misc.User />}
						/>
						<Input
							placeholder="Password"
							label="Password"
							type="password"
							startContent={<Icons.Misc.User />}
						/>
						<Input
							placeholder="Password"
							label="Password"
							type="password"
							startContent={<Icons.Misc.User />}
						/>
					</div>
					<Select label="Select Role" placeholder="Role A">
						<SelectItem key={1}>One</SelectItem>
					</Select>
					<SelectRoleAlert />
					{/* <div className="mt-2 grid grid-cols-2 overflow-y-auto h-fit bg-neutral-100 rounded-lg p-2 gap-2">
						<PermissionItem />
						<PermissionItem />
						<PermissionItem />
					</div> */}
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
