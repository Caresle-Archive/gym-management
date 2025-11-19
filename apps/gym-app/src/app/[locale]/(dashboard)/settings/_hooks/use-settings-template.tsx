"use client"

import { templateConsumer } from "@/application/client/template.client"
import { queryKeys } from "@/constants/queryKeys"
import { Template, TemplateMetadata } from "@/domain/entities/template"
import { useQuery } from "@tanstack/react-query"
import { createContext, useContext, useState } from "react"

interface SettingsTemplateProps {
	templates: Template[]
	selectedTemplateId: string
	setSelectedTemplateId: (id: string) => void
	templateItem: Template | null
	onChangeTemplateItem: (template: Template | null) => void
	changeTemplateProperty: (key: keyof TemplateMetadata, value: string) => void
}

const SettingsTemplateContext = createContext<SettingsTemplateProps>({
	templates: [],
	selectedTemplateId: "",
	setSelectedTemplateId: () => {},
	templateItem: null,
	onChangeTemplateItem: () => {},
	changeTemplateProperty: () => {},
})

export const useSettingsTemplate = () => useContext(SettingsTemplateContext)

export const SettingsTemplateProvider = ({
	children,
}: {
	children: React.ReactNode
}) => {
	const [selectedTemplateId, setSelectedTemplateId] = useState("")
	const [templateItem, onChangeTemplateItem] = useState<Template | null>(null)

	const QTemplates = useQuery({
		queryKey: [queryKeys.templates],
		queryFn: () => templateConsumer.getAllTemplates(),
	})

	const templates = QTemplates.data || []

	const changeTemplateProperty = (
		key: keyof TemplateMetadata,
		value: string,
	) => {
		const defaults: TemplateMetadata = {
			companyName: "",
			companyAddress: "",
			primaryColor: "",
			secondaryColor: "",
			fontFamily: "",
			logoUrl: "",
			fontSize: "",
			companyEmail: "",
			companyPhone: "",
		}

		const updatedTemplate = {
			...templateItem,
			metadata: {
				...defaults,
				...(templateItem?.metadata ?? {}),
				[key]: value,
			},
		}

		onChangeTemplateItem(updatedTemplate as Template)
	}

	const value: SettingsTemplateProps = {
		templates,
		selectedTemplateId,
		setSelectedTemplateId,
		templateItem,
		onChangeTemplateItem,
		changeTemplateProperty,
	}

	return (
		<SettingsTemplateContext value={value}>{children}</SettingsTemplateContext>
	)
}
