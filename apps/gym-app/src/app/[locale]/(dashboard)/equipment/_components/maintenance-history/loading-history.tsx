import Icons from "@/components/icons"
import React from "react"

export default function LoadingHistory() {
	return (
		<div className="bg-slate-200 flex-1 flex flex-col items-center justify-center gap-2 rounded-lg text-slate-500">
			<Icons.Misc.Refresh className="size-28 animate-spin" />
			<h2 className="font-semibold text-xl">Loading</h2>
		</div>
	)
}
