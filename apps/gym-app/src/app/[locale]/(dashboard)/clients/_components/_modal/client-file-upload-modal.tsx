"use client"
import Icons from "@/components/icons"
import { queryKeys } from "@/constants/queryKeys"
import {
	Button,
	Input,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
	Tooltip,
} from "@heroui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useTranslations } from "next-intl"
import React, { useState } from "react"
import { useClientFileStore } from "../../_states/client-file.state"
import FileUploader from "@/components/shared/file-uploader"
import { fileConsumer } from "@/application/client/file.client"
import { useClientShowStore } from "../../_states/client-show.state"

const FileList = ({
	files,
	onRemove,
}: {
	files: File[]
	onRemove: (file: File) => void
}) => {
	return (
		<div className="max-h-[300px] bg-neutral-100 dark:bg-neutral-800 rounded-lg p-2 flex flex-col overflow-y-auto">
			{files.map((file, index) => (
				<div
					key={index}
					className="bg-white dark:bg-neutral-700 p-2 rounded-lg flex items-center justify-between"
				>
					{file.name}
					<Tooltip color="danger" content="Remove file">
						<Button
							color="danger"
							isIconOnly
							variant="flat"
							onPress={() => onRemove(file)}
						>
							<Icons.Actions.Delete className="size-4" />
						</Button>
					</Tooltip>
				</div>
			))}
		</div>
	)
}

export default function ClientFileUploadModal() {
	const [files, setFiles] = useState<File[]>([])
	const { update, show, item } = useClientFileStore(state => state)
	const { item: itemShowing } = useClientShowStore(state => state)
	const t = useTranslations()
	const queryClient = useQueryClient()

	const mut = useMutation({
		mutationFn: async () =>
			fileConsumer.uploadClientFile(itemShowing?.id || "", files[0]),
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [queryKeys.clientFiles, { clientId: item?.clientId }],
			})
			update({ show: false })
		},
	})

	const onDropFile = (acceptedFiles: File[]) => {
		setFiles(acceptedFiles)
	}

	const onRemove = (file: File) => {
		setFiles(files.filter(f => f !== file))
	}

	const isFilesEmpty = files.length === 0

	const onSubmit = () => {
		if (isFilesEmpty) return

		mut.mutate()
	}

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="xl"
		>
			<ModalContent>
				<ModalHeader className="flex items-center gap-2">
					<Icons.Misc.Folder />
					Upload File
				</ModalHeader>
				<ModalBody>
					{!isFilesEmpty && <FileList files={files} onRemove={onRemove} />}
					{isFilesEmpty && <FileUploader onDrop={onDropFile} />}
				</ModalBody>
				<ModalFooter>
					<Button variant="ghost" onPress={() => update({ show: false })}>
						{t("cancel")}
					</Button>
					<Button color="primary" onPress={onSubmit}>
						{t("upload")}
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
