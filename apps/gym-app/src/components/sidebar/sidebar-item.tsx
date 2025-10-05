"use client"
import { AppRoute } from "@/constants/routes"
import { Link } from "@/i18n/navigation"
import { Tooltip } from "@heroui/react"
import { usePathname } from "next/navigation"
import React from "react"
import { twMerge } from "tailwind-merge"

export default function SidebarItem({
	route,
	isCollapsed = false,
}: {
	route: AppRoute
	isCollapsed?: boolean
}) {
	const pathName = usePathname()
	const isCurrentRoute = pathName.includes(route.path)

	const RouteLink = ({ children }: { children: React.ReactNode }) => {
		return <Link href={route.path}>{children}</Link>
	}

	if (isCollapsed) {
		return (
			<RouteLink>
				<Tooltip content={route.name} placement="right">
					<li
						className={twMerge(
							"p-2 hover:bg-slate-800 hover:text-white rounded-xl transition-all text-black cursor-pointer font-semibold flex items-center text-lg justify-center",
							isCurrentRoute &&
								"bg-black text-white border-white hover:bg-slate-800",
						)}
					>
						{route.icon}
					</li>
				</Tooltip>
			</RouteLink>
		)
	}

	return (
		<RouteLink>
			<li
				className={twMerge(
					"p-2 hover:bg-slate-800 rounded-xl transition-all text-black hover:text-white cursor-pointer font-semibold flex items-center gap-2 text-lg",
					isCurrentRoute &&
						"bg-black text-white border-white hover:bg-slate-800",
				)}
			>
				{route.icon}
				{route.name}
			</li>
		</RouteLink>
	)
}
