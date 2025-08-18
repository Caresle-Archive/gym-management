"use client"
import { Card, CardBody, CardHeader } from "@heroui/react"
import React from "react"

const SubscriptionCard = () => {
	return (
		<Card>
			<CardHeader className="flex flex-col items-center gap-2">
				<h3 className="font-semibold">Subscription 1</h3>
				<h2 className="text-blue-500 font-bold text-2xl">$ 89.99</h2>
				<p className="text-slate-500 text-sm">per 1 month</p>
			</CardHeader>
			<CardBody>
				<ul className="p-2">
					<li>Membership Plan: Basic</li>
					<li>Status: Active</li>
					<li>Expires: 2023-01-01</li>
				</ul>
			</CardBody>
		</Card>
	)
}

export default function SubscriptionList() {
	return (
		<div className="grid grid-cols-3 gap-2">
			<SubscriptionCard />
			<SubscriptionCard />
			<SubscriptionCard />
		</div>
	)
}
