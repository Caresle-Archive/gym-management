import Icons from "@/components/icons"
import { Button, ButtonGroup } from "@heroui/react"
import React from "react"
import { useInvocingSettingsStore } from "../../_states/invocing-settings.state"

export default function TemplateSelect() {
	const { openModal } = useInvocingSettingsStore.getState()

	const onEdit = () => {
		openModal()
	}

	return (
		<ButtonGroup>
			<Button>Select Template</Button>
			<Button isIconOnly onPress={onEdit}>
				<Icons.Actions.Edit />
			</Button>
		</ButtonGroup>
	)
}
