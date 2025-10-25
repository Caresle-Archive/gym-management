import { authService } from "@/application/serve/auth.server"
import DashboardPage from "./dashboard-page"
import { redirect } from "next/navigation"

export default async function DashboardServerPage() {
	const token = await authService.getTokenData()

	if (!token) redirect("/login")
	return <DashboardPage />
}
