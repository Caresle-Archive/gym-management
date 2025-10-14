import { motion } from "framer-motion"
import { appAnimations } from "@/constants/animations"
import { Button } from "@heroui/react"
import Icons from "@/components/icons"
import { useTranslations } from "next-intl"
import { langNamespace } from "@/constants/langNamespace"
import { useInvoiceStore } from "../_states/invoice.state"
import InvoiceFormContent from "./invoice-form/invoice-form-content"

const FormHeader = () => {
	const t = useTranslations()
	const tInvoice = useTranslations(langNamespace.invoices)
	const { update } = useInvoiceStore.getState()

	const onCloseForm = () => {
		update({ show: false })
	}

	const onSaveForm = () => {
		update({ show: false })
	}

	return (
		<div className="flex items-center justify-between mb-2">
			<div className="flex items-center gap-2">
				<Button isIconOnly variant="light" onPress={onCloseForm}>
					<Icons.Actions.Close className="size-5" />
				</Button>
				<h2 className="text-xl font-semibold">{tInvoice("formTitle")}</h2>
			</div>
			<Button color="primary" variant="solid" onPress={onSaveForm}>
				{t("save")}
			</Button>
		</div>
	)
}

export default function InvoiceForm() {
	return (
		<motion.div
			className="w-1/2 p-4 border-l border-slate-300 bg-white"
			variants={appAnimations.general}
			initial="hidden"
			animate="visible"
			exit="exit"
		>
			<FormHeader />
			<InvoiceFormContent />
		</motion.div>
	)
}
