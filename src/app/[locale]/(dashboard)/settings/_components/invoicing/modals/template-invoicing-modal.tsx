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

export default function TemplateInvoicingModal() {
	const { update, show } = useInvocingSettingsStore(state => state)
	const t = useTranslations()
	const tTemplate = useTranslations(langNamespace.settingsTemplate)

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
					<Input placeholder="Template Name" label="Template Name" />
					<div className="flex items-center gap-2">
						<Input
							placeholder={tTemplate("fontFamily")}
							label={tTemplate("fontFamily")}
						/>
						<Input
							placeholder={tTemplate("fontSize")}
							label={tTemplate("fontSize")}
							type="number"
							className="w-1/6"
							min={0}
							step={1}
						/>
					</div>
					<div className="flex items-center gap-2">
						<Input type="color" className="w-40" />
						<Input
							placeholder={tTemplate("primaryColor")}
							label={tTemplate("primaryColor")}
						/>
					</div>
					<div className="flex items-center gap-2">
						<Input type="color" className="w-40" />
						<Input
							placeholder={tTemplate("secondaryColor")}
							label={tTemplate("secondaryColor")}
						/>
					</div>
				</ModalBody>
				<ModalFooter>
					<Button variant="ghost" onPress={() => update({ show: false })}>
						{t("cancel")}
					</Button>
					<Button color="primary" onPress={() => {}}>
						{t("save")}
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
