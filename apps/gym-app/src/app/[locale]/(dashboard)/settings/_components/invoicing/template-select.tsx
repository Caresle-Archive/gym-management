import { Button, Select, SelectItem } from "@heroui/react"
import { useSettingsTemplate } from "../../_hooks/use-settings-template"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { templateConsumer } from "@/application/client/template.client"
import { Template } from "@/domain/entities/template"
import { queryKeys } from "@/constants/queryKeys"

export default function TemplateSelect() {
	const {
		templates,
		selectedTemplateId,
		setSelectedTemplateId,
		templateItem,
		onChangeTemplateItem,
	} = useSettingsTemplate()

	const isValidTemplateSelected = selectedTemplateId.trim().length > 0
	const queryClient = useQueryClient()

	const mut = useMutation({
		mutationFn: (template: Template) =>
			templateConsumer.updateTemplate(template),
		onSuccess: () => {
			setSelectedTemplateId("")
			onChangeTemplateItem(null)
			queryClient.invalidateQueries({ queryKey: [queryKeys.templates] })
		},
	})

	const onEdit = () => {
		if (!templateItem) return

		mut.mutate({ ...templateItem })
	}

	if (templates.length === 0) return <></>

	return (
		<>
			<Select
				isClearable
				label="Template"
				size="sm"
				selectedKeys={[selectedTemplateId]}
				onSelectionChange={key => {
					setSelectedTemplateId((key.currentKey as string) || "")
					const selected = templates.find(
						t => `${t.id}` === (key.currentKey as string),
					)
					onChangeTemplateItem(selected || null)
				}}
			>
				{templates.map(template => (
					<SelectItem key={template.id}>{template.name}</SelectItem>
				))}
			</Select>
			{isValidTemplateSelected && (
				<Button onPress={onEdit} color="secondary" variant="flat">
					Save
				</Button>
			)}
		</>
	)
}
