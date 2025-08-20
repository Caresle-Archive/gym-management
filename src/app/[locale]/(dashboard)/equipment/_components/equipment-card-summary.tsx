"use client"
import { Card, CardBody, CardHeader } from "@heroui/react"
import React from "react"
import { twMerge } from "tailwind-merge"

export default function EquipmentCardSummary({
	className,
	title,
	children,
}: {
	className?: string
	title: string
	children?: React.ReactNode
}) {
	return (
		<Card className={twMerge("bg-gradient-to-br", className)}>
			<CardHeader>
				<h3 className="font-semibold">{title}</h3>
			</CardHeader>
			<CardBody>{children}</CardBody>
		</Card>
	)
}
