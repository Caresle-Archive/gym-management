import React from "react"

export default function GeneralDashboardLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return <div className="w-full p-4 flex flex-col h-full gap-4">{children}</div>
}
