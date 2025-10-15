"use client"

import useCurrencySelector, {
	UseCurrencySelector,
} from "@/components/shared/currency-selector/use-currency-selector"
import { createContext, useContext } from "react"

interface PlanFormContextProps {
	currencyHandler: UseCurrencySelector
}

const PlanFormContext = createContext<PlanFormContextProps>({
	currencyHandler: {} as UseCurrencySelector,
})

export const usePlanForm = () => useContext(PlanFormContext)

export const PlanFormProvider = ({
	children,
}: {
	children: React.ReactNode
}) => {
	const currencyHandler = useCurrencySelector()

	const value: PlanFormContextProps = {
		currencyHandler,
	}

	return <PlanFormContext value={value}>{children}</PlanFormContext>
}
