"use client"
import { Button } from "@heroui/react"
import { useTheme } from "next-themes"
import Icons from "../icons"

export default function ThemeSwitcher() {
	const { theme, setTheme, resolvedTheme } = useTheme()

	const onToggle = () => {
		const currentTheme = theme === "system" ? resolvedTheme : theme
		setTheme(currentTheme === "dark" ? "light" : "dark")
	}

	return (
		<Button isIconOnly onPress={onToggle} variant="flat">
			{theme === "dark" ? <Icons.Misc.Sun /> : <Icons.Misc.Moon />}
		</Button>
	)
}
