import { authService } from "@/application/serve/auth.server"
import Sidebar from "@/components/sidebar/sidebar"
import TopBar from "@/components/topbar/top-bar"
import { AuthProvider } from "@/providers/auth-provider"
import { redirect } from "next/navigation"
import React from "react"

export default async function DashboardLayout({
	children,
}: {
	children: React.ReactNode
}) {
	const tokenPayload = await authService.getTokenData()

	if (!tokenPayload) redirect("/login")

	return (
		<AuthProvider initialUser={tokenPayload}>
			<div className="h-screen flex w-full">
				<Sidebar />
				<div className="w-full h-screen flex flex-col">
					<TopBar />
					{children}
				</div>
			</div>
		</AuthProvider>
	)
}
