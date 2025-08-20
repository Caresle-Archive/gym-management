import { motion } from "framer-motion"
import { appAnimations } from "@/constants/animations"
import { addToast, Button } from "@heroui/react"
import Icons from "@/components/icons"
import { useTranslations } from "next-intl"
import { langNamespace } from "@/constants/langNamespace"
import { useEquipmentStore } from "../_states/equipment.state"
import EquipmentFormContent from "./equipment-form/equipment-form-content"
import { equipmentValidator } from "@/domain/validators/equipment.validator"
import z from "zod"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { equipmentConsumer } from "@/application/services/equipment.service"
import { Equipment } from "@/domain/entities/equipment"
import { queryKeys } from "@/constants/queryKeys"

const FormHeader = () => {
	const t = useTranslations()
	const tEquipment = useTranslations(langNamespace.equipment)
	const { update, closeModal } = useEquipmentStore.getState()
	const queryClient = useQueryClient()

	const mut = useMutation({
		mutationFn: (item: Equipment) => equipmentConsumer.create(item),
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [queryKeys.equipment],
			})
			closeModal()
		},
	})

	const onCloseForm = () => {
		update({ show: false })
	}

	const onSaveForm = () => {
		const body = useEquipmentStore.getState().item

		const validated = equipmentValidator.safeParse(body)

		if (!validated.success) {
			const errors = z.flattenError(validated.error).fieldErrors
			addToast({
				title: t("validationError"),
				color: "danger",
				timeout: 900,
			})
			update({ errors })
			return
		}

		update({ errors: {} })
		mut.mutate({ ...validated.data, id: `temp-${Date.now()}` })
	}

	return (
		<div className="flex items-center justify-between mb-2">
			<div className="flex items-center gap-2">
				<Button
					isIconOnly
					variant="light"
					onPress={onCloseForm}
					disabled={mut.isPending}
				>
					<Icons.Actions.Close className="size-5" />
				</Button>
				<h2 className="text-xl font-semibold">{tEquipment("formTitle")}</h2>
			</div>
			<Button
				color="primary"
				variant="solid"
				onPress={onSaveForm}
				disabled={mut.isPending}
			>
				{t("save")}
			</Button>
		</div>
	)
}

export default function EquipmentForm() {
	return (
		<motion.div
			className="w-1/2 p-4 border-l border-slate-300 bg-white"
			variants={appAnimations.general}
			initial="hidden"
			animate="visible"
			exit="exit"
		>
			<FormHeader />
			<EquipmentFormContent />
		</motion.div>
	)
}
