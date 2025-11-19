import { Input } from "@heroui/react"
import React, { useState } from "react"

export default function ColorPicker({
	label,
	value,
	onChange,
}: {
	label: string
	value?: string
	onChange?: (color: string) => void
}) {
	const [inputValue, setInputValue] = useState(value ?? "")

	const onChangeDelayed = (color: string) => {
		if (color.length > 7 || color.length <= 0) return

		setInputValue(color)
		if (color.length !== 7 || !color.startsWith("#")) return

		onChange?.(color)
	}

	return (
		<div className="flex items-center gap-2">
			<Input
				type="color"
				className="w-40"
				value={value ?? ""}
				onChange={e => onChangeDelayed?.(e.target.value)}
			/>
			<Input
				placeholder={label}
				min={1}
				max={7}
				label={label}
				value={inputValue}
				onChange={e => onChangeDelayed(e.target.value)}
			/>
		</div>
	)
}
