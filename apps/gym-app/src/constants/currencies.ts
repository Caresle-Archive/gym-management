export const CURRENCIES = {
	USD: { symbol: "USD", name: "US Dollar", value: "USD" },
	EUR: { symbol: "EUR", name: "Euro", value: "EUR" },
	MXN: { symbol: "MXN", name: "Mexican Peso", value: "MXN" },
}

export const CURRENCIES_LIST = [...Object.values(CURRENCIES)]
export const DEFAULT_CURRENCY = CURRENCIES.USD
