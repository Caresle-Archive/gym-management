import Icons from "@/components/icons"
import { Button } from "@heroui/react"
import React from "react"

export default function NewTemplateButton() {
	const onPress = () => {}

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
