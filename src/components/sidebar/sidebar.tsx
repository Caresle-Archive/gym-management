import { useTranslations } from "next-intl"
import Link from "next/link"
import React from "react"
import Icons from "../icons"
import { AppRoute, routes } from "@/constants/routes"

const SidebarItem = ({ route }: { route: AppRoute }) => {
	return (
		<Link href={"/"}>
			<li className="p-2 hover:bg-blue-700 rounded-lg transition-all text-white cursor-pointer font-semibold flex items-center gap-2 text-lg">
				{route.icon}
				{route.name}
			</li>
		</Link>
	)
}

export default function Sidebar() {
	const t = useTranslations()

	return (
		<div className="w-1/6 p-2 bg-blue-500">
			<div>
				<h1 className="text-xl font-bold text-white">{t("app_name")}</h1>
			</div>
			<nav className="mt-10">
				<ul>
					{routes.map((route, index) => (
						<SidebarItem key={index} route={route} />
					))}
				</ul>
			</nav>
		</div>
	)
}
