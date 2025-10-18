import { CURRENCIES_LIST } from "@/constants/currencies"
import { Select, SelectItem } from "@heroui/react"
import React from "react"
import { UseCurrencySelector } from "./use-currency-selector"

export default function CurrencySelector({
	hook,
	isDisabled,
}: {
	hook: UseCurrencySelector
	isDisabled?: boolean
}) {
	return (
		<Select
			label="Currency"
			isDisabled={isDisabled || false}
			placeholder="Select currency"
			selectedKeys={[hook.currency]}
			onSelectionChange={keys => {
				const currency = Array.from(keys)[0] as string
				hook.setCurrency(currency)
			}}
		>
			{CURRENCIES_LIST.map(currency => (
				<SelectItem key={currency.symbol} textValue={currency.value}>
					{currency.symbol} - {currency.name}
				</SelectItem>
			))}
		</Select>
	)
}
