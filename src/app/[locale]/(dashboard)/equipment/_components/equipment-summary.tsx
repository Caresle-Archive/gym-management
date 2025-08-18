"use client"
import { Card, CardBody, CardHeader } from "@heroui/react"
import React from "react"

const EquipmentCard = () => {
	return (
		<Card>
			<CardHeader>
				<h3 className="font-semibold">Total Paid</h3>
			</CardHeader>
			<CardBody>
				<h2 className="text-blue-500 font-bold text-2xl">$ 89.99</h2>
			</CardBody>
		</Card>
	)
}

export default function EquipmentSummary() {
	return (
		<div className="grid grid-cols-3 gap-2">
			<EquipmentCard />
			<EquipmentCard />
			<EquipmentCard />
		</div>
	)
}
