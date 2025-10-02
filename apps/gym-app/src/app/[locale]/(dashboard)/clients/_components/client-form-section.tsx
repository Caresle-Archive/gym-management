"use client"
import { useClientStore } from "@/app/[locale]/(dashboard)/clients/_states/client.state"
import { AnimatePresence } from "framer-motion"
import React from "react"
import ClientForm from "./client-form"
import ClientDetailsForm from "./client-details/client-details-form"
import { useClientShowStore } from "../_states/client-show.state"

export default function ClientFormSection() {
	const { show } = useClientStore(state => state)
	const { show: showDetails } = useClientShowStore(state => state)

	return (
		<>
			<AnimatePresence>{show && <ClientForm />}</AnimatePresence>
			<AnimatePresence>{showDetails && <ClientDetailsForm />}</AnimatePresence>
		</>
	)
}
