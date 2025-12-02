import React from "react"

export default function GeneralContentWrapper({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<div className="bg-neutral-100 flex-1 rounded-lg flex flex-col p-2 min-h-0 overflow-y-auto dark:bg-neutral-800">
			{children}
		</div>
	)
}
