"use client"
import React from "react"
import TanstackProvider from "./tanstack-provider"
import { HeroUIProvider, ToastProvider } from "@heroui/react"

export default function Providers({ children }: { children: React.ReactNode }) {
	return (
		<>
			<HeroUIProvider>
				<ToastProvider placement="top-right" />
				<TanstackProvider>{children}</TanstackProvider>
			</HeroUIProvider>
		</>
	)
}
