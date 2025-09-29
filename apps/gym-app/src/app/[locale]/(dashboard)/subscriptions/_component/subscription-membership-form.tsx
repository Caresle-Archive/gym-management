import React from "react"
import { motion } from "framer-motion"
import { appAnimations } from "@/constants/animations"
import MembershipFormHeader from "./membership-form/membership-form-header"
import MembershipFormContent from "./membership-form/membership-form-content"

export default function SubscriptionMembershipForm() {
	return (
		<motion.div
			className="w-1/2 p-4 border-l border-slate-300 bg-white"
			variants={appAnimations.general}
			initial="hidden"
			animate="visible"
			exit="exit"
		>
			<MembershipFormHeader />
			<MembershipFormContent />
		</motion.div>
	)
}
