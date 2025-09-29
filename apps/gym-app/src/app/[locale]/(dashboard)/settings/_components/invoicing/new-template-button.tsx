import Icons from "@/components/icons"
import { Button } from "@heroui/react"
import React from "react"
import { useInvocingSettingsStore } from "../../_states/invocing-settings.state"

export default function NewTemplateButton() {
	const { openModal } = useInvocingSettingsStore.getState()

	const onPress = () => {
		openModal()
	}

	return (
		<Button
			color="primary"
			startContent={<Icons.Actions.Add />}
			variant="flat"
			onPress={onPress}
		>
			New Template
		</Button>
	)
}
