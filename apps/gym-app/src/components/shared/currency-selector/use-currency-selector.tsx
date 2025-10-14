"use client"
import { CURRENCIES_LIST, DEFAULT_CURRENCY } from "@/constants/currencies"
import { Currency } from "@/domain/entities/currency"
import { useState } from "react"

export interface UseCurrencySelector {
	currency: string
	setCurrency: (currency: string) => void
	getCurrencyObject: () => Currency | null
}

export default function useCurrencySelector(
	initialValue: string = DEFAULT_CURRENCY.value,
): UseCurrencySelector {
	const [currency, setCurrency] = useState(initialValue)

	const getCurrencyObject = () => {
		const currencyFound = CURRENCIES_LIST.find(c => c.value === currency)

		return currencyFound || null
	}

	return { currency, setCurrency, getCurrencyObject }
}
