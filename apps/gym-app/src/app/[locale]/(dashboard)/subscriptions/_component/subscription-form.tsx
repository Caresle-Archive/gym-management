"use client"
import { motion } from "framer-motion"
import { appAnimations } from "@/constants/animations"

import SubscriptionFormHeader from "./subscription-form/subscription-form-header"
import SubscriptionFormContent from "./subscription-form/subscription-form-content"

export default function SubscriptionForm() {
	return (
		<motion.div
			className="w-1/2 p-4 border-l border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900"
			variants={appAnimations.general}
			initial="hidden"
			animate="visible"
			exit="exit"
		>
			<SubscriptionFormHeader />
			<SubscriptionFormContent />
		</motion.div>
	)
}
