"use client"

import { EquipmentHistory } from "@/domain/entities/equipment"
import { createContext, useContext } from "react"

interface IHistoryContext {
	history: EquipmentHistory
}

const HistoryContext = createContext<IHistoryContext>({
	history: {} as EquipmentHistory,
})

export const useHistory = () => {
	return useContext(HistoryContext)
}

export const HistoryProvider = ({
	children,
	history,
}: {
	children: React.ReactNode
	history: EquipmentHistory
}) => {
	const value: IHistoryContext = {
		history,
	}

	return <HistoryContext value={value}>{children}</HistoryContext>
}
