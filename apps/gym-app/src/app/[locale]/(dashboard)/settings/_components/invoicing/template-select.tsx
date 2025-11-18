import Icons from "@/components/icons"
import { Button, Select, SelectItem } from "@heroui/react"
import { useInvocingSettingsStore } from "../../_states/invocing-settings.state"
import { useSettingsTemplate } from "../../_hooks/use-settings-template"

export default function TemplateSelect() {
	const { openModal } = useInvocingSettingsStore.getState()
	const { templates, selectedTemplateId, setSelectedTemplateId } =
		useSettingsTemplate()

	const onEdit = () => {
		openModal()
	}

	if (templates.length === 0) return <></>

	return (
		<>
			<Select
				label="Template"
				size="sm"
				selectedKeys={[selectedTemplateId]}
				onSelectionChange={key => {
					setSelectedTemplateId((key.currentKey as string) || "")
				}}
			>
				{templates.map(template => (
					<SelectItem key={template.id}>{template.name}</SelectItem>
				))}
			</Select>
			<Button isIconOnly onPress={onEdit}>
				<Icons.Actions.Edit />
			</Button>
		</>
	)
}
