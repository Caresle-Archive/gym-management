"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import {
	Button,
	cn,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
} from "@heroui/react"
import { useTranslations } from "next-intl"
import { useInvoiceShareStore } from "../../_states/invoice-share.state"
import React from "react"
import { shareMediaOptions } from "@/constants/shareMediaOptions"
import { useMutation } from "@tanstack/react-query"
import { invoiceConsumer } from "@/application/client/invoice.client"
import { InvoiceMediaMethod } from "@/domain/entities/invoice"

const ShareOption = ({
	icon,
	title,
	onPress,
	isSelected,
}: {
	title: string
	icon: React.ReactNode
	onPress: () => void
	isSelected?: boolean
}) => {
	return (
		<div
			onClick={onPress}
			className={cn(
				`bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-lg flex items-center gap-2 p-2 font-semibold
			transition-all cursor-pointer ring-0 hover:ring-1 hover:ring-primary-300 dark:hover:ring-primary-500`,
				{
					"ring-2 ring-primary-500 bg-primary-50 dark:bg-primary-950/30":
						isSelected,
				},
			)}
		>
			{icon}
			{title}
		</div>
	)
}
export default function InvoiceShareModal() {
	const { update, show, item } = useInvoiceShareStore(state => state)
	const tInvoices = useTranslations(langNamespace.invoices)
	const t = useTranslations()
	const [selectedOption, setSelectedOption] = React.useState<string | null>(
		null,
	)

	const mut = useMutation({
		mutationFn: ({
			invoiceId,
			media,
		}: {
			invoiceId: string
			media: InvoiceMediaMethod
		}) => invoiceConsumer.sendInvoice(invoiceId, media),
		onSuccess: () => {
			update({ show: false, item: null })
			setSelectedOption(null)
		},
	})

	const onSelectedOption = (option: string) => {
		setSelectedOption(option)
	}

	const onConfirmShare = () => {
		if (!item || !selectedOption) return

		mut.mutate({
			invoiceId: item.id,
			media: selectedOption as InvoiceMediaMethod,
		})
	}

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="xl"
		>
			<ModalContent>
				<ModalHeader className="flex items-center gap-2">
					<Icons.Misc.Users />
					{tInvoices("shareInvoice")}
				</ModalHeader>
				<ModalBody>
					<p>{tInvoices("form.shareOptionMsg")}</p>
					<div className="flex flex-col gap-2">
						{shareMediaOptions.map(option => (
							<ShareOption
								key={option.type}
								icon={option.icon}
								title={option.label}
								onPress={() => onSelectedOption(option.type)}
								isSelected={selectedOption === option.type}
							/>
						))}
					</div>
				</ModalBody>
				<ModalFooter>
					<Button variant="ghost" onPress={() => update({ show: false })}>
						{t("cancel")}
					</Button>
					<Button
						color="primary"
						isDisabled={!selectedOption}
						onPress={onConfirmShare}
					>
						{t("confirm")}
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
