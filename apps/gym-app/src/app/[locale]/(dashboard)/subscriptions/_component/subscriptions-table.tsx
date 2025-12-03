"use client"
import DataTable from "@/components/table/data-table"
import { useColumnsSubscriptions } from "../columns"
import { useSubscriptions } from "../_hooks/use-subscriptions"
import Icons from "@/components/icons"

export default function SubscriptionsTable() {
	const columns = useColumnsSubscriptions()
	const { subscriptions, isMembershipsEmpty } = useSubscriptions()

	if (isMembershipsEmpty) {
		return (
			<div className="flex-1 flex flex-col items-center justify-center gap-2 text-neutral-500 dark:text-neutral-400">
				<Icons.Misc.HelpCircle className="size-28" />
				<p className="font-semibold">
					No plans found. Please create one to get started.
				</p>
			</div>
		)
	}
	return <DataTable columns={columns} data={subscriptions} />
}
