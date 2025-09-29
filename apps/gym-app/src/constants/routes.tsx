import Icons from "@/components/icons"

export type AppRoute = {
	name: string
	path: string
	icon: React.ReactNode
}

export const routes: AppRoute[] = [
	{
		name: "Dashboard",
		path: "/dashboard",
		icon: <Icons.Navbar.Home />,
	},
	{
		name: "Clients",
		path: "/clients",
		icon: <Icons.Navbar.Users />,
	},
	{
		name: "Subscriptions",
		path: "/subscriptions",
		icon: <Icons.Navbar.Subscriptions />,
	},
	{
		name: "Invoices",
		path: "/invoices",
		icon: <Icons.Navbar.Invoices />,
	},
	{
		name: "Equipment",
		path: "/equipment",
		icon: <Icons.Navbar.Equipment />,
	},
	{
		name: "Settings",
		path: "/settings",
		icon: <Icons.Navbar.Settings />,
	},
]
