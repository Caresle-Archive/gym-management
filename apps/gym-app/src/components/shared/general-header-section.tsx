import React from "react"

interface GeneralHeaderSectionProps {
	title: string
	description?: string
	children?: React.ReactNode
	actions?: React.ReactNode
}

export default function GeneralHeaderSection({
	title,
	description,
	actions,
	children,
}: GeneralHeaderSectionProps) {
	return (
		<div className="flex items-center justify-between">
			<div>
				<h1 className="font-bold text-2xl">{title}</h1>
				<p className="text-neutral-500 font-semibold">{description}</p>
				{children}
			</div>
			<div>{actions}</div>
		</div>
	)
}
