"use client"
import React from "react"
import TanstackProvider from "./tanstack-provider"
import { HeroUIProvider } from "@heroui/react"

export default function Providers({ children }: { children: React.ReactNode }) {
	return (
		<>
			<HeroUIProvider>
				<TanstackProvider>{children}</TanstackProvider>
			</HeroUIProvider>
		</>
	)
}
