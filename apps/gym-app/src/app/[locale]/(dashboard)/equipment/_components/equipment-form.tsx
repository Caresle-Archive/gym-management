import { motion } from "framer-motion"
import { appAnimations } from "@/constants/animations"
import EquipmentFormContent from "./equipment-form/equipment-form-content"
import EquipmentFormHeader from "./equipment-form/equipment-form-header"

export default function EquipmentForm() {
	return (
		<motion.div
			className="w-1/2 p-4 border-l border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900"
			variants={appAnimations.general}
			initial="hidden"
			animate="visible"
			exit="exit"
		>
			<EquipmentFormHeader />
			<EquipmentFormContent />
		</motion.div>
	)
}
