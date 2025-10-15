import Icons from "@/components/icons"

export type AppRoute = {
	name: string
	path: string
	icon: React.ReactNode
	show: boolean
}

export const routes: AppRoute[] = [
	{
		name: "Dashboard",
		path: "/dashboard",
		icon: <Icons.Navbar.Home />,
		show: true,
	},
	{
		name: "Clients",
		path: "/clients",
		icon: <Icons.Navbar.Users />,
		show: true,
	},
	{
		name: "Subscriptions",
		path: "/subscriptions",
		icon: <Icons.Navbar.Subscriptions />,
		show: true,
	},
	{
		name: "Invoices",
		path: "/invoices",
		icon: <Icons.Navbar.Invoices />,
		show: false,
	},
	{
		name: "Equipment",
		path: "/equipment",
		icon: <Icons.Navbar.Equipment />,
		show: false,
	},
	{
		name: "Settings",
		path: "/settings",
		icon: <Icons.Navbar.Settings />,
		show: false,
	},
]
