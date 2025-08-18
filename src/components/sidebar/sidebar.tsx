import { useTranslations } from "next-intl"
import React from "react"
import { routes } from "@/constants/routes"
import SidebarItem from "./sidebar-item"

export default function Sidebar() {
	const t = useTranslations()

	return (
		<div className="w-1/6 p-2 bg-blue-500">
			<div>
				<h1 className="text-xl font-bold text-white">{t("app_name")}</h1>
			</div>
			<nav className="mt-10">
				<ul className="flex flex-col gap-2">
					{routes.map((route, index) => (
						<SidebarItem key={index} route={route} />
					))}
				</ul>
			</nav>
		</div>
	)
}
