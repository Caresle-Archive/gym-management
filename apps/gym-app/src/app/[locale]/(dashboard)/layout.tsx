import Sidebar from "@/components/sidebar/sidebar"
import TopBar from "@/components/topbar/top-bar"
import React from "react"

export default function DashboardLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<div className="h-screen flex w-full">
			<Sidebar />
			<div className="w-full h-screen flex flex-col">
				<TopBar />
				{children}
			</div>
		</div>
	)
}
