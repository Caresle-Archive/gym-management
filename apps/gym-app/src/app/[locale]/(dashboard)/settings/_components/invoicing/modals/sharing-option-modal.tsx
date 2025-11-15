"use client"
import Icons from "@/components/icons"
import {
	Button,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
} from "@heroui/react"
import { useTranslations } from "next-intl"
import { langNamespace } from "@/constants/langNamespace"
import { useSharingMediaStore } from "../../../_states/sharing-media.state"
import EmailOptionSection, {
	EmailOptionDataRef,
} from "./sharing-options/email-option-section"
import { shareMediaOptionsMap } from "@/constants/shareMediaOptions"
import WhatsappOptionSection, {
	WhatsappOptionDataRef,
} from "./sharing-options/whatsapp-option-section"
import TelegramOptionSection, {
	TelegramOptionDataRef,
} from "./sharing-options/telegram-option-section"
import { useRef } from "react"

export interface SharingOptionData<T> {
	getData: () => T
	validate: () => boolean
}

const RenderOptionSection = ({
	optionType,
	emailRef,
	whatsappRef,
	telegramRef,
}: {
	optionType: string
	emailRef: React.Ref<SharingOptionData<EmailOptionDataRef>>
	whatsappRef: React.Ref<SharingOptionData<WhatsappOptionDataRef>>
	telegramRef: React.Ref<SharingOptionData<TelegramOptionDataRef>>
}) => {
	switch (optionType) {
		case shareMediaOptionsMap.email.type:
			return <EmailOptionSection ref={emailRef} />
		case shareMediaOptionsMap.whatsapp.type:
			return <WhatsappOptionSection ref={whatsappRef} />
		case shareMediaOptionsMap.telegram.type:
			return <TelegramOptionSection ref={telegramRef} />
		default:
			return <div>Option not supported yet</div>
	}
}

export default function SharingOptionModal() {
	const { update, show, item, closeModal } = useSharingMediaStore(
		state => state,
	)
	const t = useTranslations()
	const tSharingOptions = useTranslations(langNamespace.settingsSharingOptions)

	const optionType = item?.name?.toLowerCase()

	const refEmailSection = useRef<SharingOptionData<EmailOptionDataRef>>(null)
	const refWhatsappSection =
		useRef<SharingOptionData<WhatsappOptionDataRef>>(null)
	const refTelegramSection =
		useRef<SharingOptionData<TelegramOptionDataRef>>(null)

	const onSave = () => {
		console.log("save preferences")
		console.log(optionType)

		const data = refEmailSection.current?.getData()
		console.log(data)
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
					{tSharingOptions("title")}
				</ModalHeader>
				<ModalBody>
					<RenderOptionSection
						optionType={optionType || ""}
						emailRef={refEmailSection}
						whatsappRef={refWhatsappSection}
						telegramRef={refTelegramSection}
					/>
				</ModalBody>
				<ModalFooter>
					<Button variant="ghost" onPress={closeModal}>
						{t("cancel")}
					</Button>
					<Button color="primary" onPress={onSave}>
						{t("save")}
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
