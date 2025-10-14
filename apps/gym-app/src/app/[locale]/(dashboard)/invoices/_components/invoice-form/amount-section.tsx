import { Input, Select, SelectItem } from "@heroui/react"
import React from "react"
import { useInvoiceStore } from "../../_states/invoice.state"
import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import Icons from "@/components/icons"
import { CURRENCIES_LIST } from "@/constants/currencies"

export default function AmountSection() {
	const t = useTranslations(langNamespace.invoices)
	const { item, setItem } = useInvoiceStore(state => state)

	return (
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
					console.log(currency)
					// setItem({ currency })
				}}
			>
				{CURRENCIES_LIST.map(currency => (
					<SelectItem key={currency.symbol} textValue={currency.value}>
						{currency.symbol} - {currency.name}
					</SelectItem>
				))}
			</Select>
		</div>
	)
}
