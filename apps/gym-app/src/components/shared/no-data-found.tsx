import React from "react"
import Icons from "../icons"

export default function NoDataFound({
	msg,
	icon,
}: {
	msg: string
	icon?: React.ReactNode
}) {
	return (
		<div className="flex items-center flex-col justify-center flex-1 bg-slate-200 rounded-lg text-slate-600 animate-pulse transition-all">
			{icon ? icon : <Icons.Misc.NoData className="size-32" />}
			<p className="font-semibold text-2xl">{msg}</p>
		</div>
	)
}
