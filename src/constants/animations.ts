const formVariants = {
	hidden: {
		x: "100%",
		opacity: 0,
	},
	exit: {
		x: "100%",
		opacity: 0,
		transition: {
			type: "tween",
			duration: 0.4,
			ease: "easeOut",
		},
	},
	visible: {
		x: 0,
		opacity: 1,
		transition: {
			type: "tween",
			duration: 0.4,
			ease: "easeIn",
		},
	},
} as const

export const appAnimations = {
	general: { ...formVariants },
}
