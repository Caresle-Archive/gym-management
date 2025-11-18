"use client"

import { templateConsumer } from "@/application/client/template.client"
import { queryKeys } from "@/constants/queryKeys"
import { Template } from "@/domain/entities/template"
import { useQuery } from "@tanstack/react-query"
import { createContext, useContext, useState } from "react"

interface SettingsTemplateProps {
	templates: Template[]
	selectedTemplateId: string
	setSelectedTemplateId: (id: string) => void
}

const SettingsTemplateContext = createContext<SettingsTemplateProps>({
	templates: [],
	selectedTemplateId: "",
	setSelectedTemplateId: () => {},
})

export const useSettingsTemplate = () => useContext(SettingsTemplateContext)

export const SettingsTemplateProvider = ({
	children,
}: {
	children: React.ReactNode
}) => {
	const [selectedTemplateId, setSelectedTemplateId] = useState("")

	const QTemplates = useQuery({
		queryKey: [queryKeys.templates],
		queryFn: () => templateConsumer.getAllTemplates(),
	})

	const templates = QTemplates.data || []

	const value: SettingsTemplateProps = {
		templates,
		selectedTemplateId,
		setSelectedTemplateId,
	}

	return (
		<SettingsTemplateContext value={value}>{children}</SettingsTemplateContext>
	)
}
