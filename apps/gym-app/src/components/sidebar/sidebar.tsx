"use client"
import { useTranslations } from "next-intl"
import React, { useState } from "react"
import { motion } from "framer-motion"
import { routes } from "@/constants/routes"
import SidebarItem from "./sidebar-item"
import Icons from "../icons"
import { Button } from "@heroui/react"
import { twMerge } from "tailwind-merge"
import { useAuth } from "@/providers/auth-provider"
import dynamic from "next/dynamic"

const ThemeSwitcher = dynamic(() => import("../shared/theme-switcher"), {
	ssr: false,
})

export default function Sidebar() {
	const t = useTranslations()
	const [isCollapsed, setIsCollapsed] = useState(false)
	const { userdata } = useAuth()

	const filteredRoutes = routes.filter(
		route =>
			route.show &&
			(!route.readPermission ||
				(userdata.permissions &&
					userdata.permissions.includes(route.readPermission))),
	)

	return (
		<motion.div
			className={twMerge(
				"p-2 bg-white dark:bg-neutral-900 border-r border-neutral-300 dark:border-neutral-700",
				isCollapsed ? "w-fit" : "w-1/6",
			)}
			initial={false}
			animate={{ width: isCollapsed ? "64px" : "16.6667%" }}
			transition={{ type: "spring", stiffness: 300, damping: 30 }}
		>
			<div className="flex items-center justify-center">
				<Button
					variant="light"
					onPress={() => setIsCollapsed(!isCollapsed)}
					startContent={
						isCollapsed ? (
							<Icons.Actions.LastPage className="text-black dark:text-neutral-100 size-5" />
						) : (
							<Icons.Actions.FirstPage className="text-black dark:text-neutral-100 size-5" />
						)
					}
					isIconOnly={isCollapsed}
				>
					{!isCollapsed && (
						<h1 className="text-xl font-bold text-black dark:text-neutral-100">
							{t("appName")}
						</h1>
					)}
				</Button>
			</div>
			<nav className="mt-10">
				<ul className="flex flex-col gap-2">
					{filteredRoutes.map((route, index) => (
						<SidebarItem key={index} route={route} isCollapsed={isCollapsed} />
					))}
				</ul>
			</nav>
			<ThemeSwitcher />
		</motion.div>
	)
}
