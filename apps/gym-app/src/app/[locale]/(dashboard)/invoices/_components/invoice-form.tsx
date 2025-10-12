import React from "react"
import { motion } from "framer-motion"
import { appAnimations } from "@/constants/animations"
import {
	Button,
	Input,
	Autocomplete,
	AutocompleteItem,
	Select,
	SelectItem,
	Card,
	CardBody,
} from "@heroui/react"
import Icons from "@/components/icons"
import { useTranslations } from "next-intl"
import { langNamespace } from "@/constants/langNamespace"
import { useInvoiceStore } from "../_states/invoice.state"
import { Client } from "@/domain/entities/client"
import { Membership } from "@/domain/entities/membership"

const FormHeader = () => {
	const t = useTranslations()
	const tInvoice = useTranslations(langNamespace.invoices)
	const { update } = useInvoiceStore.getState()

	const onCloseForm = () => {
		update({ show: false })
	}

	const onSaveForm = () => {
		update({ show: false })
	}

	return (
		<div className="flex items-center justify-between mb-2">
			<div className="flex items-center gap-2">
				<Button isIconOnly variant="light" onPress={onCloseForm}>
					<Icons.Actions.Close className="size-5" />
				</Button>
				<h2 className="text-xl font-semibold">{tInvoice("formTitle")}</h2>
			</div>
			<Button color="primary" variant="solid" onPress={onSaveForm}>
				{t("save")}
			</Button>
		</div>
	)
}

const FormContent = () => {
	const t = useTranslations(langNamespace.invoices)
	const { item, setItem } = useInvoiceStore(state => state)

	// Mock data - replace with actual data from your API
	const clients: Client[] = [
		{ id: "1", name: "John Doe", email: "john@example.com" },
		{ id: "2", name: "Jane Smith", email: "jane@example.com" },
		{ id: "3", name: "Bob Johnson", email: "bob@example.com" },
	]

	const memberships: Membership[] = [
		{ id: "1", name: "Basic" },
		{ id: "2", name: "Premium" },
		{ id: "3", name: "VIP" },
	]

	const currencies = [
		{ key: "USD", label: "USD" },
		{ key: "EUR", label: "EUR" },
		{ key: "GBP", label: "GBP" },
		{ key: "CAD", label: "CAD" },
	]

	return (
		<div className="flex flex-col gap-4">
			{/* Client Selection */}
			<Autocomplete
				placeholder="Select a client"
				items={clients}
				aria-label="Client Selector"
				label={t("form.client")}
				startContent={<Icons.Misc.Users />}
				selectedKey={item?.clientId ?? ""}
				onSelectionChange={key => {
					const selectedClient = clients.find(client => client.id === key)
					if (selectedClient) {
						setItem({
							clientId: selectedClient.id,
							clientName: selectedClient.name,
						})
					}
				}}
			>
				{client => (
					<AutocompleteItem key={client.id}>{client.name}</AutocompleteItem>
				)}
			</Autocomplete>

			{/* Membership Selection */}
			<div className="flex flex-col gap-2 overflow-y-auto">
				<label className="text-sm font-medium mb-2 block">
					Client Membership
				</label>
				<Input
					startContent={<Icons.Actions.Search />}
					placeholder="Search membership..."
				/>
				<div className="grid grid-cols-1 gap-2 overflow-y-auto p-2 max-h-[300px]">
					{memberships.map(membership => (
						<Card
							key={membership.id}
							isPressable
							isHoverable
							className={`cursor-pointer transition-all ${
								item?.membership === membership.name
									? "ring-2 ring-primary bg-primary-50"
									: "hover:bg-gray-50"
							}`}
							onPress={() => setItem({ membership: membership.name })}
						>
							<CardBody className="p-3">
								<div className="flex items-center gap-3">
									<Icons.Misc.Card className="size-5 text-primary" />
									<div>
										<h4 className="font-medium">{membership.name}</h4>
										<p className="text-sm text-gray-500">
											{membership.name} membership plan
										</p>
									</div>
								</div>
							</CardBody>
						</Card>
					))}
				</div>
			</div>

			{/* Amount and Currency */}
			<div className="grid grid-cols-2 gap-2">
				<Input
					label={t("form.amount")}
					placeholder="0.00"
					type="number"
					step="0.01"
					startContent={<Icons.Misc.Dollar />}
					value={item?.amount?.toString() ?? ""}
					onChange={e => setItem({ amount: parseFloat(e.target.value) || 0 })}
				/>
				<Select
					label="Currency"
					placeholder="Select currency"
					selectedKeys={[item?.currency ?? "USD"]}
					onSelectionChange={keys => {
						const currency = Array.from(keys)[0] as string
						setItem({ currency })
					}}
				>
					{currencies.map(currency => (
						<SelectItem key={currency.key}>{currency.label}</SelectItem>
					))}
				</Select>
			</div>
		</div>
	)
}

export default function InvoiceForm() {
	return (
		<motion.div
			className="w-1/2 p-4 border-l border-slate-300 bg-white"
			variants={appAnimations.general}
			initial="hidden"
			animate="visible"
			exit="exit"
		>
			<FormHeader />
			<FormContent />
		</motion.div>
	)
}
