import Icons from "@/components/icons"
import { PERMISSIONS } from "./permissions"

export type AppRoute = {
	name: string
	path: string
	icon: React.ReactNode
	show: boolean
	readPermission: string | null
}

export const routes: AppRoute[] = [
	{
		name: "Dashboard",
		path: "/dashboard",
		icon: <Icons.Navbar.Home />,
		show: true,
		readPermission: null,
	},
	{
		name: "Clients",
		path: "/clients",
		icon: <Icons.Navbar.Users />,
		show: true,
		readPermission: PERMISSIONS.READ_CLIENT.name,
	},
	{
		name: "Subscriptions",
		path: "/subscriptions",
		icon: <Icons.Navbar.Subscriptions />,
		show: true,
		readPermission: PERMISSIONS.READ_SUBSCRIPTIONS.name,
	},
	{
		name: "Invoices",
		path: "/invoices",
		icon: <Icons.Navbar.Invoices />,
		show: true,
		readPermission: PERMISSIONS.READ_INVOICE.name,
	},
	{
		name: "Equipment",
		path: "/equipment",
		icon: <Icons.Navbar.Equipment />,
		show: true,
		readPermission: PERMISSIONS.READ_EQUIPMENT.name,
	},
	{
		name: "Users",
		path: "/users",
		icon: <Icons.Misc.Users />,
		show: true,
		readPermission: PERMISSIONS.READ_SETTINGS.name,
	},
	{
		name: "Settings",
		path: "/settings",
		icon: <Icons.Navbar.Settings />,
		show: true,
		readPermission: PERMISSIONS.READ_SETTINGS.name,
	},
]
