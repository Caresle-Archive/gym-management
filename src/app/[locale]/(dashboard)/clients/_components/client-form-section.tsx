"use client"
import { useClientStore } from "@/states/client.state"
import { AnimatePresence } from "framer-motion"
import React from "react"
import ClientForm from "./client-form"

export default function ClientFormSection() {
	const { show } = useClientStore(state => state)

	return (
		<>
			<AnimatePresence>{show && <ClientForm />}</AnimatePresence>
		</>
	)
}
