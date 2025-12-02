import FileItem from "./files/file-item"
import { Button } from "@heroui/react"
import Icons from "@/components/icons"
import { useTranslations } from "next-intl"
import { langNamespace } from "@/constants/langNamespace"
import { useClientStore } from "../../_states/client.state"
import { useClientShowStore } from "../../_states/client-show.state"
import { useQuery } from "@tanstack/react-query"
import { queryKeys } from "@/constants/queryKeys"
import { fileConsumer } from "@/application/client/file.client"
import { useMemo } from "react"
import { useClientFileStore } from "../../_states/client-file.state"
import { ClientFile } from "@/domain/entities/client"

const EmptyFiles = () => {
	return (
		<div className="bg-neutral-100 dark:bg-neutral-800 flex-1 rounded-lg text-neutral-500 dark:text-neutral-400 flex flex-col items-center justify-center gap-2">
			<Icons.Misc.Folder className="size-28" />
			<h2>No Files upload for this client</h2>
		</div>
	)
}

const AddFileButton = () => {
	const t = useTranslations(langNamespace.clients)
	const { update } = useClientFileStore.getState()

	const onAddFile = () => {
		const item = useClientShowStore.getState().item

		const fileItem: ClientFile = {
			id: "",
			clientId: item?.id || "",
			name: "",
			filePath: "",
			fileType: "",
			uploadDate: new Date(),
		}

		update({ show: true, item: fileItem })
	}

	return (
		<Button
			startContent={<Icons.Actions.Add />}
			color="primary"
			variant="flat"
			onPress={onAddFile}
		>
			{t("form.addFile")}
		</Button>
	)
}

export default function FilesForm() {
	const t = useTranslations(langNamespace.clients)
	const { item } = useClientShowStore(state => state)

	const QFiles = useQuery({
		queryKey: [queryKeys.clientFiles, { clientId: item?.id }],
		queryFn: () => fileConsumer.getFilesByClientId(item?.id || ""),
		enabled: !!item?.id,
	})

	const files = useMemo(() => QFiles.data ?? [], [QFiles])
	const isEmpty = files.length === 0

	return (
		<div className="flex flex-1 overflow-y-auto flex-col h-full gap-2">
			<div className="flex items-center justify-between">
				<h2 className="font-semibold dark:text-neutral-100">
					{t("files.title")}
				</h2>
				<AddFileButton />
			</div>
			<div className="flex flex-col flex-1 gap-2 overflow-y-auto">
				{isEmpty && <EmptyFiles />}
				{!isEmpty && files.map((file, i) => <FileItem key={i} file={file} />)}
			</div>
		</div>
	)
}
