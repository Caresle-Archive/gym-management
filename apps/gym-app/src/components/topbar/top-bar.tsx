"use client"

import {
	Button,
	Dropdown,
	DropdownItem,
	DropdownMenu,
	DropdownTrigger,
} from "@heroui/react"
import Icons from "@/components/icons"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"
import { useMutation } from "@tanstack/react-query"
import { authConsumer } from "@/application/client/auth.client"
import { useAuth } from "@/providers/auth-provider"

const NotificationButton = () => {
	return (
		<Dropdown>
			<DropdownTrigger>
				<Button isIconOnly variant="light">
					<Icons.Actions.Notification />
				</Button>
			</DropdownTrigger>
			<DropdownMenu aria-label="Notifications">
				<DropdownItem
					key="alert1"
					endContent={
						<Button isIconOnly color="danger" size="sm" variant="light">
							<Icons.Actions.Close />
						</Button>
					}
				>
					New member registered
				</DropdownItem>
				<DropdownItem key="alert2">Membership expiring soon</DropdownItem>
				<DropdownItem key="alert3">Payment received</DropdownItem>
			</DropdownMenu>
		</Dropdown>
	)
}

export default function TopBar() {
	const t = useTranslations()
	const router = useRouter()
	const { userdata } = useAuth()

	const onProfile = () => {
		router.push("/settings")
	}

	const mut = useMutation({
		mutationFn: () => authConsumer.logout(""),
		onSuccess: () => {
			router.push("/login")
		},
	})

	return (
		<div className="p-2 border-b border-b-slate-300 flex items-center justify-between">
			<h2 className="text-xl font-bold">Gym Management System</h2>
			<div className="flex gap-2">
				{/* <NotificationButton /> */}
				<Dropdown>
					<DropdownTrigger>
						<Button
							variant="light"
							startContent={<Icons.Misc.User />}
							className="capitalize"
						>
							{userdata.username}
						</Button>
					</DropdownTrigger>
					<DropdownMenu aria-label="user menu">
						<DropdownItem
							key={"profile"}
							variant="flat"
							startContent={<Icons.Misc.User />}
							onPress={onProfile}
						>
							{t("profile")}
						</DropdownItem>
						<DropdownItem
							onPress={() => mut.mutate()}
							key={"logout"}
							color="danger"
							variant="flat"
							className="text-danger"
							startContent={<Icons.Misc.Logout />}
						>
							{t("logout")}
						</DropdownItem>
					</DropdownMenu>
				</Dropdown>
			</div>
		</div>
	)
}
