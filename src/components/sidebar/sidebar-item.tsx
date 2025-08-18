"use client"
import { AppRoute } from "@/constants/routes"
import { Link } from "@/i18n/navigation"
import { usePathname } from "next/navigation"
import React from "react"
import { twMerge } from "tailwind-merge"

export default function SidebarItem({ route }: { route: AppRoute }) {
	const pathName = usePathname()
	const isCurrentRoute = pathName.includes(route.path)

	return (
		<Link href={route.path}>
			<li
				className={twMerge(
					"p-2 hover:bg-blue-700 rounded-lg transition-all text-white cursor-pointer font-semibold flex items-center gap-2 text-lg",
					isCurrentRoute &&
						"bg-white text-blue-500 border-white hover:bg-white",
				)}
			>
				{route.icon}
				{route.name}
			</li>
		</Link>
	)
}
