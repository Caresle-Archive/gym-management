import React from "react"
import { motion } from "framer-motion"
import { appAnimations } from "@/constants/animations"
import MembershipFormHeader from "./membership-form/membership-form-header"
import MembershipFormContent from "./membership-form/membership-form-content"
import { PlanFormProvider } from "../_hooks/use-plan-form"

export default function SubscriptionMembershipForm() {
	return (
		<motion.div
			className="w-1/2 p-4 border-l border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 flex flex-col overflow-y-auto"
			variants={appAnimations.general}
			initial="hidden"
			animate="visible"
			exit="exit"
		>
			<PlanFormProvider>
				<MembershipFormHeader />
				<MembershipFormContent />
			</PlanFormProvider>
		</motion.div>
	)
}
