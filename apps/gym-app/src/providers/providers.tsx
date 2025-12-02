"use client"
import React from "react"
import TanstackProvider from "./tanstack-provider"
import { HeroUIProvider, ToastProvider } from "@heroui/react"
import { ThemeProvider } from "./theme-provider"

export default function Providers({ children }: { children: React.ReactNode }) {
	return (
		<>
			<ThemeProvider attribute={"class"}>
				<HeroUIProvider>
					<ToastProvider placement="top-right" />
					<TanstackProvider>{children}</TanstackProvider>
				</HeroUIProvider>
			</ThemeProvider>
		</>
	)
}
