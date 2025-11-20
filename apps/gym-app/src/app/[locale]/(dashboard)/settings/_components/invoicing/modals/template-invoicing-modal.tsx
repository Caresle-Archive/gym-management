"use client"
import Icons from "@/components/icons"
import {
	Button,
	Input,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
} from "@heroui/react"
import { useTranslations } from "next-intl"
import { useInvocingSettingsStore } from "../../../_states/invocing-settings.state"
import { langNamespace } from "@/constants/langNamespace"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { templateConsumer } from "@/application/client/template.client"
import { Template } from "@/domain/entities/template"
import { useState } from "react"
import { queryKeys } from "@/constants/queryKeys"

export default function TemplateInvoicingModal() {
	const { update, show, closeModal } = useInvocingSettingsStore(state => state)
	const t = useTranslations()
	const tTemplate = useTranslations(langNamespace.settingsTemplate)
	const [name, setName] = useState("")
	const queryClient = useQueryClient()

	const mut = useMutation({
		mutationFn: (data: Template) => templateConsumer.createTemplate(data),
		onSuccess: () => {
			closeModal()
			setName("")
			queryClient.invalidateQueries({
				queryKey: [queryKeys.templates],
			})
		},
	})

	const onSubmit = () => {
		mut.mutate({ content: "", name, metadata: null, id: "" })
	}

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="4xl"
		>
			<ModalContent>
				<ModalHeader className="flex items-center gap-2">
					<Icons.Misc.Users />
					{tTemplate("title")}
				</ModalHeader>
				<ModalBody>
					<Input
						placeholder="Template Name"
						label="Template Name"
						value={name}
						onChange={e => setName(e.target.value)}
					/>
				</ModalBody>
				<ModalFooter>
					<Button variant="ghost" onPress={() => update({ show: false })}>
						{t("cancel")}
					</Button>
					<Button
						color="primary"
						onPress={onSubmit}
						isDisabled={name.trim().length === 0 || mut.isPending}
					>
						{t("save")}
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
