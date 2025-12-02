import Icons from "@/components/icons"
import React from "react"

export default function EmptySubscriptionHistory() {
	return (
		<div className="bg-neutral-100 dark:bg-neutral-800 flex-1 rounded-lg flex flex-col items-center justify-center gap-1 text-neutral-500 dark:text-neutral-400">
			<Icons.Misc.Books className="size-28" />
			<h2 className="font-semibold text-lg">No subscription history</h2>
		</div>
	)
}
