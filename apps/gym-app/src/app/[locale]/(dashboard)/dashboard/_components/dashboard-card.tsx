"use client"
import { Card, CardBody } from "@heroui/react"

export default function DashboardCard({
	title,
	value,
	subTitle,
	icon,
}: {
	title: string
	value: string
	subTitle?: string
	icon?: React.ReactNode
}) {
	return (
		<Card className="dark:bg-neutral-800">
			<CardBody className="flex flex-col gap-2">
				<h3 className="text-neutral-500 dark:text-neutral-400 text-sm">
					{title}
				</h3>
				<div className="flex items-center justify-between">
					<div>
						<h2 className="font-bold text-2xl dark:text-neutral-100">
							{value}
						</h2>
						<h3 className="font-bold text-sm text-green-500 dark:text-green-400">
							{subTitle}
						</h3>
					</div>
					{icon && (
						<div className="bg-blue-500/10 dark:bg-blue-500/20 w-fit p-3 rounded-lg text-blue-500 dark:text-blue-400 h-fit">
							{icon}
						</div>
					)}
				</div>
			</CardBody>
		</Card>
	)
}
