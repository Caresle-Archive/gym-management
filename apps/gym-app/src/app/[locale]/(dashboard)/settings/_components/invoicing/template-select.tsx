import { Button, Select, SelectItem } from "@heroui/react"
import { useSettingsTemplate } from "../../_hooks/use-settings-template"

export default function TemplateSelect() {
	const {
		templates,
		selectedTemplateId,
		setSelectedTemplateId,
		templateItem,
		onChangeTemplateItem,
	} = useSettingsTemplate()

	const isValidTemplateSelected = selectedTemplateId.trim().length > 0

	const onEdit = () => {
		console.log(templateItem)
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
						t => t.id === (key.currentKey as string),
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
