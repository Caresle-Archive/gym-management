import FileItem from "./files/file-item"
import { Button } from "@heroui/react"
import Icons from "@/components/icons"
import { useTranslations } from "next-intl"
import { langNamespace } from "@/constants/langNamespace"

export default function FilesForm() {
	const t = useTranslations(langNamespace.clients)

	return (
		<div className="flex flex-1 overflow-y-auto flex-col h-full gap-2">
			<div className="flex items-center justify-between">
				<div>Files form</div>
				<Button startContent={<Icons.Actions.Add />}>
					{t("form.addFile")}
				</Button>
			</div>
			<div className="flex flex-col flex-1 gap-2 overflow-y-auto">
				{Array.from({ length: 5 }).map((_, i) => (
					<FileItem key={i} />
				))}
			</div>
		</div>
	)
}
