"use client"
import { useTranslations } from "next-intl"
import React, { useState } from "react"
import { motion } from "framer-motion"
import { routes } from "@/constants/routes"
import SidebarItem from "./sidebar-item"
import Icons from "../icons"
import { Button } from "@heroui/react"
import { twMerge } from "tailwind-merge"

export default function Sidebar() {
	const t = useTranslations()
	const [isCollapsed, setIsCollapsed] = useState(false)

	return (
		<motion.div
			className={twMerge("p-2 bg-blue-500", isCollapsed ? "w-fit" : "w-1/6")}
			initial={false}
			animate={{ width: isCollapsed ? "64px" : "16.6667%" }}
			transition={{ type: "spring", stiffness: 300, damping: 30 }}
		>
			<div>
				<Button
					variant="light"
					onPress={() => setIsCollapsed(!isCollapsed)}
					startContent={
						isCollapsed ? (
							<Icons.Actions.LastPage className="text-white size-5" />
						) : (
							<Icons.Actions.FirstPage className="text-white size-5" />
						)
					}
					isIconOnly={isCollapsed}
				>
					{!isCollapsed && (
						<h1 className="text-xl font-bold text-white">{t("appName")}</h1>
					)}
				</Button>
			</div>
			<nav className="mt-10">
				<ul className="flex flex-col gap-2">
					{routes.map((route, index) => (
						<SidebarItem key={index} route={route} isCollapsed={isCollapsed} />
					))}
				</ul>
			</nav>
		</motion.div>
	)
}
